import assert from "node:assert/strict";
import test from "node:test";
import { gzipSync } from "node:zlib";
import { approvedFeeds, normalizeAwinCsv, syncApprovedFeeds } from "../lib/approved-feeds.js";

const feed = { merchantId: "42", name: "Approved partner", url: "https://productdata.awin.com/datafeed/download/example" };
const header = "merchant_id,merchant_product_id,product_name,search_price,currency,aw_deep_link,description,saving,in_stock,merchant_image_url";
const row = '42,abc,"Dog food, 2 kg",9.99,EUR,http://www.awin1.com/pclick.php?p=10&a=21&m=42,"Multi-line\nwith ""quotes""",3.00,1,';
const csv = header + "\r\n" + row;

function withFeeds(value) {
  const previous = process.env.PETSQUARE_AWIN_FEEDS;
  process.env.PETSQUARE_AWIN_FEEDS = JSON.stringify(value);
  return () => {
    if (previous === undefined) delete process.env.PETSQUARE_AWIN_FEEDS;
    else process.env.PETSQUARE_AWIN_FEEDS = previous;
  };
}

test("approved CSV preserves merchant ID, prices, multiline data and the tracked offer", () => {
  const [item] = normalizeAwinCsv(csv, feed);
  assert.equal(item.id, "abc");
  assert.equal(item.name, "Dog food, 2 kg");
  assert.equal(item.description, 'Multi-line\nwith "quotes"');
  assert.equal(item.price, 9.99);
  assert.equal(item.original_price, 12.99);
  assert.equal(item.source_url, "https://www.awin1.com/pclick.php?p=10&a=21&m=42");
});

test("reject a mixed merchant feed and discard invalid tracking destinations", () => {
  assert.throws(() => normalizeAwinCsv(csv + "\r\n" + row.replace(/^42,/, "84,"), feed), /different merchant/);
  assert.throws(() => normalizeAwinCsv(csv.replace("&m=42", "&m=84"), feed), /no usable/);
  assert.throws(() => normalizeAwinCsv(csv.replace("www.awin1.com", "wrong.example"), feed), /no usable/);
  assert.throws(() => normalizeAwinCsv(csv + '"', feed), /Invalid Awin CSV/);
});

test("only configured approved feed URLs are requested and redirects are refused", async t => {
  t.after(withFeeds([feed]));
  const result = await syncApprovedFeeds({
    dryRun: true,
    fetchFeed: async (url, options) => {
      assert.equal(url, feed.url);
      assert.equal(options.redirect, "error");
      return new Response(gzipSync(csv));
    },
  });
  assert.deepEqual(result, { feeds: [{ merchantId: "42", itemCount: 1 }], itemCount: 1 });
});

test("an empty allowlist makes no requests and an arbitrary URL is refused before download", async t => {
  t.after(withFeeds([]));
  const fetchFeed = () => assert.fail("Unexpected outgoing request");
  assert.deepEqual(await syncApprovedFeeds({ fetchFeed }), { feeds: [], itemCount: 0 });
  process.env.PETSQUARE_AWIN_FEEDS = JSON.stringify([{ ...feed, url: "https://example.com/download.csv" }]);
  assert.throws(approvedFeeds, /Create-a-Feed/);
  await assert.rejects(syncApprovedFeeds({ dryRun: true, fetchFeed }), /Create-a-Feed/);
});
