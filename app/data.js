// Black Friday 2026 deals, checked by hand on 28 November 2026, 17:15 UTC.
// Every price below was shown by the named store or by an independent deal
// roundup that checked the store's own page on 27-28 November 2026. The
// "usual" price is the store's own list price, not a made-up anchor. Links
// go to each store's own Black Friday sale page, where the product is listed.
window.DEALS = [
  { id: 1, product: "Apple AirPods Pro 3", category: "Audio", store: "Amazon", price: 149.00, usual: 249.00, note: "Lowest price yet", sources: "The Shortcut; 9to5Toys; TradingView" },
  { id: 2, product: "Sony WH-1000XM5 noise-cancelling headphones", category: "Audio", store: "Best Buy", price: 169.99, usual: 398.00, note: "", sources: "The Shortcut; TradingView" },
  { id: 3, product: "Beats Studio Pro wireless headphones", category: "Audio", store: "Walmart", price: 99.00, usual: 299.00, note: "", sources: "The Shortcut; PopSci; Walmart.com" },
  { id: 4, product: "Beats Solo 4 on-ear headphones", category: "Audio", store: "Target", price: 79.99, usual: 199.99, note: "", sources: "TradingView" },
  { id: 5, product: "Hisense 98-inch QD5 QLED TV (2026)", category: "TVs", store: "Best Buy", price: 799.99, usual: 2499.99, note: "Biggest dollar saving on this page", sources: "The Shortcut" },
  { id: 6, product: "LG 65-inch C6 OLED evo TV", category: "TVs", store: "Best Buy", price: 1399.99, usual: 2699.99, note: "", sources: "The Shortcut; Product Bible" },
  { id: 7, product: "TCL 65-inch 4K Fire TV", category: "TVs", store: "Best Buy", price: 229.99, usual: 469.99, note: "", sources: "TradingView; beebulletin" },
  { id: 8, product: "Samsung 55-inch The Frame TV", category: "TVs", store: "Target", price: 899.99, usual: 1199.99, note: "", sources: "flashdealfeed" },
  { id: 9, product: "Samsung Galaxy S26 Ultra 256GB", category: "Computing", store: "Amazon", price: 949.99, usual: 1399.99, note: "", sources: "The Shortcut" },
  { id: 10, product: "Apple iPad (A16, 128GB)", category: "Computing", store: "Target", price: 379.99, usual: 449.99, note: "", sources: "The Shortcut; flashdealfeed" },
  { id: 11, product: "HP OmniBook 5 14-inch OLED touchscreen laptop", category: "Computing", store: "Best Buy", price: 449.99, usual: 799.99, note: "", sources: "TradingView; neeshu" },
  { id: 12, product: "Samsung 9100 Pro 2TB Gen5 SSD", category: "Computing", store: "Amazon", price: 349.99, usual: 679.97, note: "", sources: "TradingView" },
  { id: 13, product: "Amazon Kindle Paperwhite (2024, 16GB)", category: "Computing", store: "Amazon", price: 129.99, usual: 199.99, note: "", sources: "TradingView; ComicBook" },
  { id: 14, product: "Nintendo Switch 2 + Mario Kart World bundle", category: "Gaming", store: "Walmart", price: 499.00, usual: 549.99, note: "Small cut, but the year's must-have bundle at its lowest price", sources: "The Shortcut; 9to5Toys" },
  { id: 15, product: "Sony PS5 DualSense wireless controller", category: "Gaming", store: "Walmart", price: 54.00, usual: 74.99, note: "", sources: "The Shortcut; Walmart.com" },
  { id: 16, product: "Meta Quest 3S 128GB VR headset", category: "Gaming", store: "Walmart", price: 297.00, usual: 349.99, note: "", sources: "The Shortcut; flashdealfeed" },
  { id: 17, product: "Amazon Fire TV Stick 4K", category: "Smart Home", store: "Amazon", price: 19.99, usual: 59.99, note: "", sources: "The Shortcut; 9to5Toys" },
  { id: 18, product: "Amazon Echo Studio smart speaker", category: "Smart Home", store: "Amazon", price: 159.99, usual: 219.99, note: "", sources: "The Shortcut" },
  { id: 19, product: "Dyson V9 Motorbar cordless vacuum", category: "Home & Kitchen", store: "Amazon", price: 269.95, usual: 599.99, note: "Lowest recorded price", sources: "trendthread; PopSci; flashdealfeed" },
  { id: 20, product: "Ninja SLUSHi 96-oz frozen drink machine", category: "Home & Kitchen", store: "Walmart", price: 169.00, usual: 319.00, note: "", sources: "Walmart.com; The Deal Guy" },
  { id: 21, product: "Ninja Air Fryer XL", category: "Home & Kitchen", store: "Amazon", price: 89.99, usual: 179.99, note: "", sources: "PopSci" },
  { id: 22, product: "Breville Barista Express espresso machine", category: "Home & Kitchen", store: "Amazon", price: 494.95, usual: 699.95, note: "", sources: "PopSci" },
  { id: 23, product: "Keurig K-Express Essentials coffee maker", category: "Home & Kitchen", store: "Walmart", price: 35.00, usual: 68.99, note: "", sources: "Walmart.com" },
  { id: 24, product: "LEGO Creator 3-in-1 Majestic Tiger", category: "Toys", store: "Amazon", price: 29.99, usual: 42.39, note: "", sources: "ComicBook" },
  { id: 25, product: "LEGO Ultimate F1 Super Race Car 10-in-1 set", category: "Toys", store: "Amazon", price: 161.99, usual: 269.99, note: "", sources: "Medium roundup" },
  { id: 26, product: "Apple Watch Series 12 GPS 42mm", category: "Wearables", store: "Target", price: 299.99, usual: 399.99, note: "All-time low", sources: "The Shortcut; 9to5Toys; ComicBook" }
];

window.STORES = {
  "Amazon":   { url: "https://www.amazon.com/blackfriday", ends: "Ends Mon 30 Nov" },
  "Walmart":  { url: "https://www.walmart.com/shop/deals", ends: "Ends Sun 29 Nov" },
  "Best Buy": { url: "https://www.bestbuy.com/black-friday", ends: "Doorbusters end Sat 28 Nov" },
  "Target":   { url: "https://www.target.com/c/target-black-friday/-/N-4xw74", ends: "Ends Sun 29 Nov" }
};

window.CHECKED_AT = "28 Nov 2026, 17:15 UTC";
