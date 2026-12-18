import datetime, pathlib
root=pathlib.Path('.')
today=datetime.date.today().isoformat()
products=[
 ("Handheld Steam Cleaner","handheld-steam-cleaner.html","https://s.click.aliexpress.com/e/_c2x1rOod"),
 ("Multifunctional Kitchen Scissors","kitchen-scissors.html","https://s.click.aliexpress.com/e/_c3B1DwKt"),
 ("Stainless Steel Cutting Board","stainless-steel-cutting-board.html","https://s.click.aliexpress.com/e/_c3EpliPT"),
 ("Foldable LED Lantern","foldable-led-lantern.html","https://s.click.aliexpress.com/e/_c4SUNHGp"),
 ("Handheld Vacuum Sealer","handheld-vacuum-sealer.html","https://s.click.aliexpress.com/e/_c4LwoYOh"),
]
name,page,link=products[datetime.date.today().toordinal()%len(products)]
html=f"""<!doctype html><html lang='en'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>Today's Viral Find: {name}</title><meta name='description' content='Daily viral find from Viral Finds Daily: {name}.'></head><body style='font-family:Arial;max-width:760px;margin:40px auto;padding:20px'><p>#ad Affiliate link</p><h1>Today's Viral Find: {name}</h1><p>Updated {today}. See the full product page for benefits and details.</p><p><a href='{page}'>View product page</a></p><p><a href='{link}'>Check it on AliExpress</a></p></body></html>"""
(root/'daily-find.html').write_text(html)
sitemap=(root/'sitemap.xml').read_text()
if 'daily-find' not in sitemap:
    sitemap=sitemap.replace('</urlset>',f"  <url><loc>https://viral-finds-daily.pages.dev/daily-find</loc><lastmod>{today}</lastmod></url>\n</urlset>")
(root/'sitemap.xml').write_text(sitemap)
print(name,today)
