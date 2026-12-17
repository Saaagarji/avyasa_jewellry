"""
AVYASA storefront Admin setup (idempotent).

Runs Admin GraphQL through the Shopify CLI (`shopify store execute`) using the
CLI's stored store authorisation. No API keys or tokens are read or stored here.

Steps (each can be run on its own):
  audit        read-only: shop, products, collections, menus, pages, policies, publications
  backup       save current policies, menus and pages to docs/shopify/backups/<date>/
  metafields   create product metafield definitions (no values are written)
  collections  create 9 category + 3 edit smart collections, publish to Online Store
  pages        create/update About, FAQ, Jewellery Care; set Contact template
  menus        main-menu (nested), footer (help), footer-shop
  policies     privacy, terms, refund from docs/policies/html (owner's wording)
  products     create the 5 initial DRAFT products with images (no price, stock or specs invented)
  readback     read back everything created and write docs/onboarding/admin-readback.json

Usage:  python tools/admin-setup/setup.py <step> [<step> ...]
"""
import json, os, subprocess, sys, tempfile, datetime, mimetypes, pathlib, urllib.request

STORE = "65utu1-1n.myshopify.com"
ROOT = pathlib.Path(__file__).resolve().parents[2]
LOG = ROOT / "docs" / "shopify" / "admin-setup-log.jsonl"
SHOPIFY = "shopify.cmd" if os.name == "nt" else "shopify"


def gql(query, variables=None, mutate=False):
    with tempfile.TemporaryDirectory() as d:
        qf = pathlib.Path(d) / "q.graphql"
        qf.write_text(query, encoding="utf-8")
        cmd = [SHOPIFY, "store", "execute", "-s", STORE, "--no-input", "-j", "--query-file", str(qf)]
        if variables is not None:
            vf = pathlib.Path(d) / "v.json"
            vf.write_text(json.dumps(variables), encoding="utf-8")
            cmd += ["--variable-file", str(vf)]
        if mutate:
            cmd.append("--allow-mutations")
        out = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8")
    for stream in (out.stdout, out.stderr):
        for line in stream.splitlines():
            if line.startswith('{"error"'):
                err = json.loads(line)["error"]
                raise RuntimeError(err.get("tryMessage") or err.get("message"))
    body = out.stdout.strip()
    start = body.find("{")
    if start < 0:
        raise RuntimeError("CLI returned no JSON:\n" + (out.stdout + out.stderr)[-2000:])
    data, _ = json.JSONDecoder().raw_decode(body[start:])
    if isinstance(data, dict) and "error" in data:
        raise RuntimeError(data["error"].get("tryMessage") or data["error"].get("message"))
    return data.get("data", data) if isinstance(data, dict) else data


def log(step, payload):
    LOG.parent.mkdir(parents=True, exist_ok=True)
    with LOG.open("a", encoding="utf-8") as f:
        f.write(json.dumps({"at": datetime.datetime.now().isoformat(timespec="seconds"), "step": step, **payload}, ensure_ascii=False) + "\n")


def check_user_errors(res, key):
    errs = (res.get(key) or {}).get("userErrors") or []
    if errs:
        raise RuntimeError(f"{key}: {errs}")
    return res[key]


# ---------------------------------------------------------------- audit / backup
def audit():
    q = """{ shop { name email currencyCode primaryDomain { host } plan { displayName } }
      products(first: 50) { nodes { id handle title status } }
      collections(first: 50) { nodes { id handle title templateSuffix } }
      menus(first: 20) { nodes { id handle title items { title url items { title url } } } }
      pages(first: 50) { nodes { id handle title templateSuffix isPublished body } }
      shop2: shop { shopPolicies { type title body url } }
      publications(first: 10) { nodes { id name } } }"""
    return gql(q)


def backup():
    data = audit()
    d = ROOT / "docs" / "shopify" / "backups" / datetime.date.today().isoformat()
    d.mkdir(parents=True, exist_ok=True)
    (d / "store-audit.json").write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8")
    for p in data["shop2"]["shopPolicies"]:
        (d / f"policy-{p['type'].lower()}.html").write_text(p["body"] or "", encoding="utf-8")
    log("backup", {"dir": str(d.relative_to(ROOT))})
    print("backup written to", d)


def online_store_publication():
    pubs = gql("{ publications(first: 20) { nodes { id name } } }")["publications"]["nodes"]
    for p in pubs:
        if p["name"] == "Online Store":
            return p["id"]
    raise RuntimeError("Online Store publication not found")


# ---------------------------------------------------------------- metafields
METAFIELDS = [
    ("purity", "Silver purity", "single_line_text_field", "e.g. 925 sterling silver. Leave blank until confirmed by AVYASA."),
    ("metal_colour", "Metal colour / finish", "single_line_text_field", "e.g. Silver, Gold-polished, Rhodium-finished."),
    ("net_silver_weight_g", "Net silver weight (g)", "number_decimal", "Net silver weight in grams, as weighed by AVYASA."),
    ("stone_type", "Stones / materials", "single_line_text_field", "e.g. Kundan, CZ, Pearl, Enamel, Mother of Pearl."),
    ("dimensions", "Dimensions", "single_line_text_field", "e.g. Necklace length 40 cm; earring drop 5 cm."),
    ("care_instructions", "Care instructions", "multi_line_text_field", "Optional product-specific care note."),
    ("short_description", "Short description", "single_line_text_field", "One-line summary shown under the price."),
    ("silver_pricing_mode", "Silver pricing mode", "single_line_text_field", "Reserved for the future silver auto-pricing service. Not active."),
]


def metafields():
    existing = gql("""{ metafieldDefinitions(first: 100, ownerType: PRODUCT, namespace: "custom") { nodes { key } } }""")
    have = {n["key"] for n in existing["metafieldDefinitions"]["nodes"]}
    m = """mutation($d: MetafieldDefinitionInput!) { metafieldDefinitionCreate(definition: $d) { createdDefinition { id key } userErrors { field message code } } }"""
    for key, name, typ, desc in METAFIELDS:
        if key in have:
            print("exists", key); continue
        res = gql(m, {"d": {"name": name, "namespace": "custom", "key": key, "type": typ, "description": desc,
                            "ownerType": "PRODUCT", "pin": True, "access": {"storefront": "PUBLIC_READ"}}}, mutate=True)
        r = check_user_errors(res, "metafieldDefinitionCreate")
        log("metafields", {"key": key, "id": r["createdDefinition"]["id"]}); print("created", key)


# ---------------------------------------------------------------- collections
# Collection banners come from the theme (banner_map / edit templates); no image is sent here.
CATEGORIES = [
    ("rings", "Rings", "Rings", None, "Silver rings from AVYASA — everyday bands, cocktail rings and statement pieces from Indore."),
    ("earrings", "Earrings", "Earrings", "av-category-earrings.jpg", "Jhumkas, chandbalis, studs and drops in silver — traditional and contemporary earrings from AVYASA."),
    ("necklaces-pendants", "Necklaces & Pendants", "Necklaces & Pendants", "av-category-necklaces-pendants.jpg", "Necklace sets, chokers and pendants in silver — heritage and modern designs from AVYASA, Indore."),
    ("bracelets-bangles", "Bracelets & Bangles", "Bracelets & Bangles", "av-category-bracelets-bangles.jpg", "Kadas, bangles and bracelets in silver — stacked, festive and everyday styles from AVYASA."),
    ("chains", "Chains", "Chains", None, "Silver chains from AVYASA — layer them, wear them alone or pair them with a pendant."),
    ("anklets", "Anklets", "Anklets", None, "Silver anklets and payals from AVYASA — delicate everyday pairs and festive designs."),
    ("brooches", "Brooches", "Brooches", "av-category-brooches.jpg", "Sculptural brooches from AVYASA — animal, floral and heritage motifs to pin on a sherwani, saree or coat."),
    ("watches", "Watches", "Watches", "av-category-watches.jpg", "Jewellery watches from AVYASA — embellished dials and bracelet straps for festive dressing."),
    ("mens-jewellery", "Men's Jewellery", "Men's Jewellery", None, "Men's jewellery from AVYASA — brooches, chains, rings and kadas for weddings and every day."),
]
EDITS = [
    ("ahsaas", "Ahsaas — The Traditional Collection", "edit-ahsaas", "av-ahsaas-hero-green-drop-set.jpg",
     "<p>Ahsaas means feeling. Heirloom-inspired jewellery rooted in Indian craft traditions — Kundan, Jadau, Moissanite, Polki-style, Fusion, Heritage and South Indian inspired designs.</p>",
     "Ahsaas — Traditional Silver Jewellery | AVYASA", "Kundan, Jadau, Polki-style and temple-inspired silver jewellery from AVYASA's traditional collection, Ahsaas."),
    ("italian-affair", "The Italian Affair", "edit-italian", "av-italian-edit-linear-pendant.jpg",
     "<p>Sleek, contemporary silhouettes with an Italian-inspired design sensibility — mother-of-pearl, cubic zirconia, enamel and pearl.</p>",
     "The Italian Affair — Contemporary Silver Jewellery | AVYASA", "Contemporary, Italian-inspired 925 silver jewellery in mother-of-pearl, CZ, enamel and pearl from AVYASA."),
    ("shaadi-edit", "The Shaadi Edit", "edit-shaadi", "av-shaadi-edit-rani-haar.jpg",
     "<p>Maang tikkas, haathphools, bajubandhs and complete bridal sets — plus the Sangeet and Cocktail edits and jewellery for every occasion.</p>",
     "The Shaadi Edit — Bridal & Occasion Jewellery | AVYASA", "Bridal sets, maang tikkas, haathphools, bajubandhs and Sangeet and Cocktail jewellery from AVYASA, Indore."),
]


def collections(theme_id=None):  # theme_id kept for CLI compatibility; unused
    pub = online_store_publication()
    have = {n["handle"]: n for n in gql("{ collections(first: 100) { nodes { id handle } } }")["collections"]["nodes"]}
    m = """mutation($input: CollectionInput!) { collectionCreate(input: $input) { collection { id handle } userErrors { field message } } }"""
    specs = []
    for handle, title, ptype, img, desc in CATEGORIES:
        specs.append({"handle": handle, "title": title, "descriptionHtml": f"<p>{desc}</p>",
                      "seo": {"title": f"{title} — Silver Jewellery | AVYASA", "description": desc},
                      "ruleSet": {"appliedDisjunctively": False, "rules": [{"column": "TYPE", "relation": "EQUALS", "condition": ptype}]},
                      "sortOrder": "CREATED_DESC", "_img": img})
    for handle, title, tag, img, desc, seo_t, seo_d in EDITS:
        specs.append({"handle": handle, "title": title, "descriptionHtml": desc, "templateSuffix": handle,
                      "seo": {"title": seo_t, "description": seo_d},
                      "ruleSet": {"appliedDisjunctively": False, "rules": [{"column": "TAG", "relation": "EQUALS", "condition": tag}]},
                      "sortOrder": "CREATED_DESC", "_img": img})
    for s in specs:
        img = s.pop("_img")
        if s["handle"] in have:
            print("exists", s["handle"]); continue
        res = gql(m, {"input": s}, mutate=True)
        c = check_user_errors(res, "collectionCreate")["collection"]
        pr = gql("""mutation($id: ID!, $p: [PublicationInput!]!) { publishablePublish(id: $id, input: $p) { userErrors { field message } } }""",
                 {"id": c["id"], "p": [{"publicationId": pub}]}, mutate=True)
        check_user_errors(pr, "publishablePublish")
        log("collections", {"handle": c["handle"], "id": c["id"]}); print("created", c["handle"])


# ---------------------------------------------------------------- pages
PAGES = [
    ("about", "About AVYASA", "about", "<p>AVYASA is a fine silver jewellery brand offering thoughtfully curated jewellery and accessories, including 925 sterling silver jewellery, traditional designs and contemporary collections. AVYASA operates under Shri Kothari Jewellers, Indore.</p>"),
    ("faq", "Frequently Asked Questions", "faq", ""),
    ("jewellery-care", "Jewellery Care", "care", ""),
    ("contact", "Contact", "contact", ""),
    ("gifting", "Gifting", "gifting", ""),
]


def pages():
    have = {n["handle"]: n for n in gql("{ pages(first: 100) { nodes { id handle templateSuffix } } }")["pages"]["nodes"]}
    for handle, title, suffix, body in PAGES:
        if handle in have:
            if have[handle]["templateSuffix"] != suffix:
                res = gql("""mutation($id: ID!, $p: PageUpdateInput!) { pageUpdate(id: $id, page: $p) { page { id } userErrors { field message } } }""",
                          {"id": have[handle]["id"], "p": {"templateSuffix": suffix}}, mutate=True)
                check_user_errors(res, "pageUpdate"); print("template set", handle)
            else:
                print("exists", handle)
            continue
        res = gql("""mutation($p: PageCreateInput!) { pageCreate(page: $p) { page { id handle } userErrors { field message } } }""",
                  {"p": {"title": title, "handle": handle, "body": body, "templateSuffix": suffix, "isPublished": True}}, mutate=True)
        p = check_user_errors(res, "pageCreate")["page"]
        log("pages", {"handle": p["handle"], "id": p["id"]}); print("created", handle)


# ---------------------------------------------------------------- menus
def _item(title, url, items=None):
    d = {"title": title, "type": "HTTP", "url": url}
    if items:
        d["items"] = items
    return d


def menus():
    cats = [_item(t, f"/collections/{h}") for h, t, *_ in CATEGORIES]
    main = [
        _item("Home", "/"),
        _item("Shop", "/collections/all"),
        _item("Category", "/collections", cats),
        _item("Collection", "/collections", [
            _item("Ahsaas — The Traditional Collection", "/collections/ahsaas"),
            _item("The Italian Affair", "/collections/italian-affair"),
            _item("The Shaadi Edit", "/collections/shaadi-edit")]),
        _item("Gifting", "/pages/gifting"),
        _item("About us", "/pages/about"),
        _item("Contact", "/pages/contact"),
    ]
    help_menu = [_item("Contact", "/pages/contact"), _item("Gifting", "/pages/gifting"), _item("FAQ", "/pages/faq"), _item("Jewellery Care", "/pages/jewellery-care"),
                 _item("Refund & Returns", "/policies/refund-policy"), _item("Terms & Conditions", "/policies/terms-of-service"),
                 _item("Privacy Policy", "/policies/privacy-policy"), _item("Search", "/search")]
    shop_menu = cats + [_item("All collections", "/collections")]
    have = {n["handle"]: n for n in gql("{ menus(first: 50) { nodes { id handle title } } }")["menus"]["nodes"]}
    upd = """mutation($id: ID!, $title: String!, $items: [MenuItemUpdateInput!]!) { menuUpdate(id: $id, title: $title, items: $items) { menu { id handle } userErrors { field message } } }"""
    crt = """mutation($title: String!, $handle: String!, $items: [MenuItemCreateInput!]!) { menuCreate(title: $title, handle: $handle, items: $items) { menu { id handle } userErrors { field message } } }"""
    for handle, title, items in [("main-menu", "Main menu", main), ("footer", "Help", help_menu), ("footer-shop", "Shop", shop_menu)]:
        if handle in have:
            res = gql(upd, {"id": have[handle]["id"], "title": title, "items": items}, mutate=True)
            check_user_errors(res, "menuUpdate"); print("updated", handle)
        else:
            res = gql(crt, {"title": title, "handle": handle, "items": items}, mutate=True)
            check_user_errors(res, "menuCreate"); print("created", handle)
        log("menus", {"handle": handle})


# ---------------------------------------------------------------- policies
def policies():
    hdir = ROOT / "docs" / "policies" / "html"
    for typ, fname in [("PRIVACY_POLICY", "privacy-policy.html"), ("TERMS_OF_SERVICE", "terms-of-service.html"), ("REFUND_POLICY", "refund-policy.html")]:
        body = (hdir / fname).read_text(encoding="utf-8")
        res = gql("""mutation($p: ShopPolicyInput!) { shopPolicyUpdate(shopPolicy: $p) { shopPolicy { type url } userErrors { field message } } }""",
                  {"p": {"type": typ, "body": body}}, mutate=True)
        errs = (res.get("shopPolicyUpdate") or {}).get("userErrors") or []
        if errs:
            log("policies", {"type": typ, "skipped": errs}); print("SKIPPED", typ, "-", errs[0]["message"]); continue
        r = res["shopPolicyUpdate"]
        log("policies", {"type": typ, "url": r["shopPolicy"]["url"]}); print("updated", typ)


# ---------------------------------------------------------------- products
PRODUCTS = json.loads((pathlib.Path(__file__).parent / "products.json").read_text(encoding="utf-8"))


def staged_upload(path):
    size = os.path.getsize(path)
    mime = mimetypes.guess_type(path)[0] or "image/jpeg"
    res = gql("""mutation($i: [StagedUploadInput!]!) { stagedUploadsCreate(input: $i) { stagedTargets { url resourceUrl parameters { name value } } userErrors { field message } } }""",
              {"i": [{"resource": "IMAGE", "filename": os.path.basename(path), "mimeType": mime, "fileSize": str(size), "httpMethod": "POST"}]}, mutate=True)
    t = check_user_errors(res, "stagedUploadsCreate")["stagedTargets"][0]
    boundary = "----avyasa" + os.urandom(8).hex()
    body = b""
    for p in t["parameters"]:
        body += f"--{boundary}\r\nContent-Disposition: form-data; name=\"{p['name']}\"\r\n\r\n{p['value']}\r\n".encode()
    body += f"--{boundary}\r\nContent-Disposition: form-data; name=\"file\"; filename=\"{os.path.basename(path)}\"\r\nContent-Type: {mime}\r\n\r\n".encode()
    body += pathlib.Path(path).read_bytes() + f"\r\n--{boundary}--\r\n".encode()
    req = urllib.request.Request(t["url"], data=body, method="POST", headers={"Content-Type": f"multipart/form-data; boundary={boundary}"})
    with urllib.request.urlopen(req, timeout=180) as r:
        if r.status not in (200, 201, 204):
            raise RuntimeError(f"upload failed {r.status}")
    return t["resourceUrl"]


def products():
    have = {n["handle"] for n in gql("{ products(first: 250) { nodes { handle } } }")["products"]["nodes"]}
    m = """mutation($p: ProductCreateInput!, $media: [CreateMediaInput!]) { productCreate(product: $p, media: $media) { product { id handle status variants(first: 1) { nodes { id price } } } userErrors { field message } } }"""
    for spec in PRODUCTS:
        if spec["handle"] in have:
            print("exists", spec["handle"]); continue
        media = []
        for img, alt in spec["images"]:
            url = staged_upload(str(ROOT / "media" / "avyasa" / "Products" / img))
            media.append({"originalSource": url, "mediaContentType": "IMAGE", "alt": alt})
        p = {k: spec[k] for k in ("title", "handle", "descriptionHtml", "productType", "vendor", "tags")}
        p["status"] = spec.get("status", "DRAFT")
        p["seo"] = spec["seo"]
        res = gql(m, {"p": p, "media": media}, mutate=True)
        prod = check_user_errors(res, "productCreate")["product"]
        log("products", {"handle": prod["handle"], "id": prod["id"], "status": prod["status"], "images": len(media)})
        print("created", prod["status"], prod["handle"])

        # Owner-supplied price only; never invented here.
        if spec.get("price"):
            vid = prod["variants"]["nodes"][0]["id"]
            r = gql("""mutation($pid: ID!, $v: [ProductVariantsBulkInput!]!) { productVariantsBulkUpdate(productId: $pid, variants: $v) { productVariants { id price } userErrors { field message } } }""",
                    {"pid": prod["id"], "v": [{"id": vid, "price": spec["price"]}]}, mutate=True)
            check_user_errors(r, "productVariantsBulkUpdate"); print("   price", spec["price"])

        if spec.get("status") == "ACTIVE":
            pub = online_store_publication()
            r = gql("""mutation($id: ID!, $p: [PublicationInput!]!) { publishablePublish(id: $id, input: $p) { userErrors { field message } } }""",
                    {"id": prod["id"], "p": [{"publicationId": pub}]}, mutate=True)
            check_user_errors(r, "publishablePublish"); print("   published to Online Store")

        for handle in spec.get("collections", []):
            cid = gql("query($h: String!) { collectionByHandle(handle: $h) { id } }", {"h": handle})["collectionByHandle"]["id"]
            r = gql("""mutation($id: ID!, $ids: [ID!]!) { collectionAddProducts(id: $id, productIds: $ids) { userErrors { field message } } }""",
                    {"id": cid, "ids": [prod["id"]]}, mutate=True)
            check_user_errors(r, "collectionAddProducts"); print("   added to", handle)


def readback():
    q = """{ products(first: 50) { nodes { id handle title status productType vendor tags totalInventory descriptionHtml
              media(first: 20) { nodes { alt mediaContentType status } }
              variants(first: 5) { nodes { price sku inventoryItem { tracked } } } } }
      collections(first: 50) { nodes { id handle title templateSuffix updatedAt productsCount { count } ruleSet { rules { column relation condition } } resourcePublicationsV2(first: 5) { nodes { isPublished publication { name } } } } }
      metafieldDefinitions(first: 50, ownerType: PRODUCT, namespace: "custom") { nodes { id key name type { name } } }
      menus(first: 20) { nodes { id handle title items { title url items { title url items { title url } } } } }
      pages(first: 50) { nodes { id handle title templateSuffix isPublished } }
      shop { shopPolicies { id type title url updatedAt body } } }"""
    data = gql(q)
    out = ROOT / "docs" / "onboarding" / "admin-readback.json"
    out.write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8")
    print("readback written:", out)
    return data


if __name__ == "__main__":
    steps = sys.argv[1:] or ["audit"]
    theme_id = os.environ.get("AVYASA_THEME_ID")
    for s in steps:
        print("==", s)
        if s == "audit":
            print(json.dumps(audit(), indent=1, ensure_ascii=False)[:4000])
        elif s == "collections":
            collections(theme_id)
        else:
            globals()[s]()
