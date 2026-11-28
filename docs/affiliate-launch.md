# Austria affiliate launch

The shop and deals use approved Austrian affiliate product feeds. Awin handles outbound attribution and participating retailers handle payments, fulfilment and returns. Austrian service providers apply separately in the Business portal and appear in Pet services after admin review. Profile views, contact clicks and submitted enquiries are separate counts. Confirmed and completed bookings require a provider integration and agreement.

## Enable a partner feed

1. Apply the affiliate feed migration in Supabase. Ensure the Austria reference row is present from the seed.
2. After the Austrian programme has approved PetSquare and granted permission to use its feed data, use Awin Create-a-Feed to generate a standard comma-delimited CSV download URL for that advertiser. Gzip and uncompressed CSV are supported. Include merchant_id, merchant_product_id, product_name, search_price, currency and aw_deep_link. Optional fields include description, old_price, saving, valid_from, valid_to, in_stock, category_name, merchant_category, aw_image_url and merchant_image_url.
3. In server environment settings, set PETSQUARE_AWIN_FEEDS to a JSON array with one entry per approved Austrian advertiser. Each entry has merchantId as a string, name for display and url as the private download URL. Configure the Supabase service credential for writes and CRON_SECRET for the existing daily sync endpoint.
4. Run npm run scrape:dry to validate the approved feed without writing. Then run npm run scrape or use Sync approved Awin feeds under Admin. Removing an advertiser from the array removes its inventory from the storefront immediately without deleting the stored snapshot.

Start with zooplus Austria after approval. Treat the other retailers in the strategy as prospects until each advertiser approves PetSquare and grants feed and display rights. Use Awin reporting for attributed orders and commissions. Keep referred order value separate from earned commission. PetSquare Club rewards, direct checkout, subscriptions and paid service events are later phases.

[Awin Create-a-Feed instructions](https://success.awin.com/articles/en_US/Knowledge/How-can-I-access-a-Product-Feed)
