-- Idempotent Catalog Seed for Dryfish Store (PostgreSQL)
-- 5 Categories and 34 Products

-- 1. UPSERT CATEGORIES
INSERT INTO categories (name, name_en, name_ta, slug, sort_order, description, status)
VALUES
('Pattarai Karuvadu', 'Pattarai Karuvadu', 'பட்டறை கருவாடு', 'pattarai-karuvadu', 1, 'Traditional wood-cured dry fish from Rameswaram', 'ACTIVE'),
('Dried Fish', 'Dried Fish', 'கருவாடு', 'dried-fish', 2, 'Authentic sun-dried coastal seafood', 'ACTIVE'),
('Thokku & Curry', 'Thokku & Curry', 'தொக்கு', 'thokku-and-curry', 3, 'Flavor-packed seafood thokku and rich curry delicacies', 'ACTIVE'),
('Podi, Sambal & Ready-to-Eat', 'Podi, Sambal & Ready-to-Eat', 'பொடி & சம்பல்', 'podi-sambal-and-ready-to-eat', 4, 'Ready to eat podi, crispy poriyal and authentic sambals', 'ACTIVE'),
('Fish Masala', 'Fish Masala', 'மீன் மசாலா', 'fish-masala', 5, 'Special handcrafted coastal fish curry & fry masalas', 'ACTIVE')
ON CONFLICT (name) DO UPDATE SET
    name_en = EXCLUDED.name_en,
    name_ta = EXCLUDED.name_ta,
    slug = EXCLUDED.slug,
    sort_order = EXCLUDED.sort_order,
    description = EXCLUDED.description,
    status = EXCLUDED.status,
    updated_at = CURRENT_TIMESTAMP;

-- 2. UPSERT PRODUCTS (Keyed by unique slug)

-- [1] Pattarai Karuvadu
INSERT INTO products (
    product_name, name_en, name_ta, slug, category_id, price, discount_price, mrp,
    weight_label, salt_level, tags, image_url, description_en, description_ta, in_stock, status, stock_quantity
)
SELECT
    'Pattarai Vanjaram Neimeen Karuvadu', 'Pattarai Vanjaram Neimeen Karuvadu', 'பட்டறை வஞ்சிரம் நெய்மீன் கருவாடு', 'pattarai-vanjaram-neimeen-karuvadu',
    c.id, 1050.00, 1050.00, 1100.00, NULL, 'REGULAR', 'seer fish', '/assets/products/pattarai-vanjaram-neimeen-karuvadu.jpg', '', '', true, 'ACTIVE', 50
FROM categories c WHERE c.slug = 'pattarai-karuvadu'
ON CONFLICT (slug) DO UPDATE SET
    product_name = EXCLUDED.product_name,
    name_en = EXCLUDED.name_en,
    name_ta = EXCLUDED.name_ta,
    price = EXCLUDED.price,
    discount_price = EXCLUDED.discount_price,
    mrp = EXCLUDED.mrp,
    weight_label = EXCLUDED.weight_label,
    salt_level = EXCLUDED.salt_level,
    tags = EXCLUDED.tags,
    image_url = EXCLUDED.image_url,
    category_id = EXCLUDED.category_id,
    updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
    product_name, name_en, name_ta, slug, category_id, price, discount_price, mrp,
    weight_label, salt_level, tags, image_url, description_en, description_ta, in_stock, status, stock_quantity
)
SELECT
    'Pattarai Paarai Karuvadu', 'Pattarai Paarai Karuvadu', 'பட்டறை பாறை கருவாடு', 'pattarai-paarai-karuvadu',
    c.id, 600.00, 600.00, 650.00, NULL, 'REGULAR', '', '/assets/products/pattarai-paarai-karuvadu.jpg', '', '', true, 'ACTIVE', 50
FROM categories c WHERE c.slug = 'pattarai-karuvadu'
ON CONFLICT (slug) DO UPDATE SET
    product_name = EXCLUDED.product_name,
    name_en = EXCLUDED.name_en,
    name_ta = EXCLUDED.name_ta,
    price = EXCLUDED.price,
    discount_price = EXCLUDED.discount_price,
    mrp = EXCLUDED.mrp,
    weight_label = EXCLUDED.weight_label,
    salt_level = EXCLUDED.salt_level,
    tags = EXCLUDED.tags,
    image_url = EXCLUDED.image_url,
    category_id = EXCLUDED.category_id,
    updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
    product_name, name_en, name_ta, slug, category_id, price, discount_price, mrp,
    weight_label, salt_level, tags, image_url, description_en, description_ta, in_stock, status, stock_quantity
)
SELECT
    'Katta Karuvadu', 'Katta Karuvadu', 'கட்டா கருவாடு', 'katta-karuvadu',
    c.id, 600.00, 600.00, 650.00, '500g', 'REGULAR', '', '/assets/products/katta-karuvadu.jpg', '', '', true, 'ACTIVE', 50
FROM categories c WHERE c.slug = 'pattarai-karuvadu'
ON CONFLICT (slug) DO UPDATE SET
    product_name = EXCLUDED.product_name,
    name_en = EXCLUDED.name_en,
    name_ta = EXCLUDED.name_ta,
    price = EXCLUDED.price,
    discount_price = EXCLUDED.discount_price,
    mrp = EXCLUDED.mrp,
    weight_label = EXCLUDED.weight_label,
    salt_level = EXCLUDED.salt_level,
    tags = EXCLUDED.tags,
    image_url = EXCLUDED.image_url,
    category_id = EXCLUDED.category_id,
    updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
    product_name, name_en, name_ta, slug, category_id, price, discount_price, mrp,
    weight_label, salt_level, tags, image_url, description_en, description_ta, in_stock, status, stock_quantity
)
SELECT
    'Vilaimeen Karuvadu', 'Vilaimeen Karuvadu', 'விலைமீன் கருவாடு', 'vilaimeen-karuvadu',
    c.id, 600.00, 600.00, 650.00, '500g', 'REGULAR', '', '/assets/products/vilaimeen-karuvadu.jpg', '', '', true, 'ACTIVE', 50
FROM categories c WHERE c.slug = 'pattarai-karuvadu'
ON CONFLICT (slug) DO UPDATE SET
    product_name = EXCLUDED.product_name,
    name_en = EXCLUDED.name_en,
    name_ta = EXCLUDED.name_ta,
    price = EXCLUDED.price,
    discount_price = EXCLUDED.discount_price,
    mrp = EXCLUDED.mrp,
    weight_label = EXCLUDED.weight_label,
    salt_level = EXCLUDED.salt_level,
    tags = EXCLUDED.tags,
    image_url = EXCLUDED.image_url,
    category_id = EXCLUDED.category_id,
    updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
    product_name, name_en, name_ta, slug, category_id, price, discount_price, mrp,
    weight_label, salt_level, tags, image_url, description_en, description_ta, in_stock, status, stock_quantity
)
SELECT
    'Pattarai Thadiyan Karuvadu', 'Pattarai Thadiyan Karuvadu', 'பட்டறை தடியன் கருவாடு', 'pattarai-thadiyan-karuvadu',
    c.id, 550.00, 550.00, 600.00, NULL, 'REGULAR', '', '/assets/products/pattarai-thadiyan-karuvadu.jpg', '', '', true, 'ACTIVE', 50
FROM categories c WHERE c.slug = 'pattarai-karuvadu'
ON CONFLICT (slug) DO UPDATE SET
    product_name = EXCLUDED.product_name,
    name_en = EXCLUDED.name_en,
    name_ta = EXCLUDED.name_ta,
    price = EXCLUDED.price,
    discount_price = EXCLUDED.discount_price,
    mrp = EXCLUDED.mrp,
    weight_label = EXCLUDED.weight_label,
    salt_level = EXCLUDED.salt_level,
    tags = EXCLUDED.tags,
    image_url = EXCLUDED.image_url,
    category_id = EXCLUDED.category_id,
    updated_at = CURRENT_TIMESTAMP;

-- [2] Dried Fish
INSERT INTO products (
    product_name, name_en, name_ta, slug, category_id, price, discount_price, mrp,
    weight_label, salt_level, tags, image_url, description_en, description_ta, in_stock, status, stock_quantity
)
SELECT
    'Sa Vaalai Karuvadu', 'Sa Vaalai Karuvadu', 'சா வாலை கருவாடு', 'sa-vaalai-karuvadu',
    c.id, 600.00, 600.00, 650.00, '500g', 'LIGHT', '', '/assets/products/sa-vaalai-karuvadu.jpg', '', '', true, 'ACTIVE', 50
FROM categories c WHERE c.slug = 'dried-fish'
ON CONFLICT (slug) DO UPDATE SET
    product_name = EXCLUDED.product_name, name_en = EXCLUDED.name_en, name_ta = EXCLUDED.name_ta,
    price = EXCLUDED.price, discount_price = EXCLUDED.discount_price, mrp = EXCLUDED.mrp,
    weight_label = EXCLUDED.weight_label, salt_level = EXCLUDED.salt_level, tags = EXCLUDED.tags,
    image_url = EXCLUDED.image_url, category_id = EXCLUDED.category_id, updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
    product_name, name_en, name_ta, slug, category_id, price, discount_price, mrp,
    weight_label, salt_level, tags, image_url, description_en, description_ta, in_stock, status, stock_quantity
)
SELECT
    'Thirukkai Karuvadu (Stingray)', 'Thirukkai Karuvadu (Stingray)', 'திருக்கை கருவாடு', 'thirukkai-karuvadu-stingray',
    c.id, 600.00, 600.00, 650.00, NULL, 'REGULAR', 'stingray', '/assets/products/thirukkai-karuvadu-stingray.jpg', '', '', true, 'ACTIVE', 50
FROM categories c WHERE c.slug = 'dried-fish'
ON CONFLICT (slug) DO UPDATE SET
    product_name = EXCLUDED.product_name, name_en = EXCLUDED.name_en, name_ta = EXCLUDED.name_ta,
    price = EXCLUDED.price, discount_price = EXCLUDED.discount_price, mrp = EXCLUDED.mrp,
    weight_label = EXCLUDED.weight_label, salt_level = EXCLUDED.salt_level, tags = EXCLUDED.tags,
    image_url = EXCLUDED.image_url, category_id = EXCLUDED.category_id, updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
    product_name, name_en, name_ta, slug, category_id, price, discount_price, mrp,
    weight_label, salt_level, tags, image_url, description_en, description_ta, in_stock, status, stock_quantity
)
SELECT
    'Paal Sura', 'Paal Sura', 'பால் சுறா', 'paal-sura',
    c.id, 600.00, 600.00, 650.00, '500g', 'REGULAR', 'shark', '/assets/products/paal-sura.jpg', '', '', true, 'ACTIVE', 50
FROM categories c WHERE c.slug = 'dried-fish'
ON CONFLICT (slug) DO UPDATE SET
    product_name = EXCLUDED.product_name, name_en = EXCLUDED.name_en, name_ta = EXCLUDED.name_ta,
    price = EXCLUDED.price, discount_price = EXCLUDED.discount_price, mrp = EXCLUDED.mrp,
    weight_label = EXCLUDED.weight_label, salt_level = EXCLUDED.salt_level, tags = EXCLUDED.tags,
    image_url = EXCLUDED.image_url, category_id = EXCLUDED.category_id, updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
    product_name, name_en, name_ta, slug, category_id, price, discount_price, mrp,
    weight_label, salt_level, tags, image_url, description_en, description_ta, in_stock, status, stock_quantity
)
SELECT
    'Goa Nethili (Paal)', 'Goa Nethili (Paal)', 'கோவா நெத்திலி (பால்)', 'goa-nethili-paal',
    c.id, 600.00, 600.00, 650.00, NULL, 'LIGHT', 'nethili, anchovy', '/assets/products/goa-nethili-paal.jpg', '', '', true, 'ACTIVE', 50
FROM categories c WHERE c.slug = 'dried-fish'
ON CONFLICT (slug) DO UPDATE SET
    product_name = EXCLUDED.product_name, name_en = EXCLUDED.name_en, name_ta = EXCLUDED.name_ta,
    price = EXCLUDED.price, discount_price = EXCLUDED.discount_price, mrp = EXCLUDED.mrp,
    weight_label = EXCLUDED.weight_label, salt_level = EXCLUDED.salt_level, tags = EXCLUDED.tags,
    image_url = EXCLUDED.image_url, category_id = EXCLUDED.category_id, updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
    product_name, name_en, name_ta, slug, category_id, price, discount_price, mrp,
    weight_label, salt_level, tags, image_url, description_en, description_ta, in_stock, status, stock_quantity
)
SELECT
    'Kozhi Karuvadu (Chicken Fish)*', 'Kozhi Karuvadu (Chicken Fish)*', 'கோழி கருவாடு', 'kozhi-karuvadu-chicken-fish',
    c.id, 450.00, 450.00, 500.00, NULL, 'REGULAR', '', '/assets/products/kozhi-karuvadu-chicken-fish.jpg', '', '', true, 'ACTIVE', 50
FROM categories c WHERE c.slug = 'dried-fish'
ON CONFLICT (slug) DO UPDATE SET
    product_name = EXCLUDED.product_name, name_en = EXCLUDED.name_en, name_ta = EXCLUDED.name_ta,
    price = EXCLUDED.price, discount_price = EXCLUDED.discount_price, mrp = EXCLUDED.mrp,
    weight_label = EXCLUDED.weight_label, salt_level = EXCLUDED.salt_level, tags = EXCLUDED.tags,
    image_url = EXCLUDED.image_url, category_id = EXCLUDED.category_id, updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
    product_name, name_en, name_ta, slug, category_id, price, discount_price, mrp,
    weight_label, salt_level, tags, image_url, description_en, description_ta, in_stock, status, stock_quantity
)
SELECT
    'Maavula Karuvadu', 'Maavula Karuvadu', 'மாவுலா கருவாடு', 'maavula-karuvadu',
    c.id, 550.00, 550.00, 600.00, '500g', 'REGULAR', '', '/assets/products/maavula-karuvadu.jpg', '', '', true, 'ACTIVE', 50
FROM categories c WHERE c.slug = 'dried-fish'
ON CONFLICT (slug) DO UPDATE SET
    product_name = EXCLUDED.product_name, name_en = EXCLUDED.name_en, name_ta = EXCLUDED.name_ta,
    price = EXCLUDED.price, discount_price = EXCLUDED.discount_price, mrp = EXCLUDED.mrp,
    weight_label = EXCLUDED.weight_label, salt_level = EXCLUDED.salt_level, tags = EXCLUDED.tags,
    image_url = EXCLUDED.image_url, category_id = EXCLUDED.category_id, updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
    product_name, name_en, name_ta, slug, category_id, price, discount_price, mrp,
    weight_label, salt_level, tags, image_url, description_en, description_ta, in_stock, status, stock_quantity
)
SELECT
    'Mathi (Saalai) Karuvadu', 'Mathi (Saalai) Karuvadu', 'மத்தி (சாளை) கருவாடு', 'mathi-saalai-karuvadu',
    c.id, 250.00, 250.00, 300.00, NULL, 'REGULAR', 'sardine', '/assets/products/mathi-saalai-karuvadu.jpg', '', '', true, 'ACTIVE', 50
FROM categories c WHERE c.slug = 'dried-fish'
ON CONFLICT (slug) DO UPDATE SET
    product_name = EXCLUDED.product_name, name_en = EXCLUDED.name_en, name_ta = EXCLUDED.name_ta,
    price = EXCLUDED.price, discount_price = EXCLUDED.discount_price, mrp = EXCLUDED.mrp,
    weight_label = EXCLUDED.weight_label, salt_level = EXCLUDED.salt_level, tags = EXCLUDED.tags,
    image_url = EXCLUDED.image_url, category_id = EXCLUDED.category_id, updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
    product_name, name_en, name_ta, slug, category_id, price, discount_price, mrp,
    weight_label, salt_level, tags, image_url, description_en, description_ta, in_stock, status, stock_quantity
)
SELECT
    'Kilathi (Neimeen) Karuvadu', 'Kilathi (Neimeen) Karuvadu', 'கிளாத்தி (நெய்மீன்) கருவாடு', 'kilathi-neimeen-karuvadu',
    c.id, 550.00, 550.00, 600.00, NULL, 'REGULAR', '', '/assets/products/kilathi-neimeen-karuvadu.jpg', '', '', true, 'ACTIVE', 50
FROM categories c WHERE c.slug = 'dried-fish'
ON CONFLICT (slug) DO UPDATE SET
    product_name = EXCLUDED.product_name, name_en = EXCLUDED.name_en, name_ta = EXCLUDED.name_ta,
    price = EXCLUDED.price, discount_price = EXCLUDED.discount_price, mrp = EXCLUDED.mrp,
    weight_label = EXCLUDED.weight_label, salt_level = EXCLUDED.salt_level, tags = EXCLUDED.tags,
    image_url = EXCLUDED.image_url, category_id = EXCLUDED.category_id, updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
    product_name, name_en, name_ta, slug, category_id, price, discount_price, mrp,
    weight_label, salt_level, tags, image_url, description_en, description_ta, in_stock, status, stock_quantity
)
SELECT
    'Aayirai Meen Karuvadu', 'Aayirai Meen Karuvadu', 'அயிரை மீன் கருவாடு', 'aayirai-meen-karuvadu',
    c.id, 450.00, 450.00, 500.00, NULL, 'REGULAR', 'medicinal', '/assets/products/aayirai-meen-karuvadu.jpg', '', '', true, 'ACTIVE', 50
FROM categories c WHERE c.slug = 'dried-fish'
ON CONFLICT (slug) DO UPDATE SET
    product_name = EXCLUDED.product_name, name_en = EXCLUDED.name_en, name_ta = EXCLUDED.name_ta,
    price = EXCLUDED.price, discount_price = EXCLUDED.discount_price, mrp = EXCLUDED.mrp,
    weight_label = EXCLUDED.weight_label, salt_level = EXCLUDED.salt_level, tags = EXCLUDED.tags,
    image_url = EXCLUDED.image_url, category_id = EXCLUDED.category_id, updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
    product_name, name_en, name_ta, slug, category_id, price, discount_price, mrp,
    weight_label, salt_level, tags, image_url, description_en, description_ta, in_stock, status, stock_quantity
)
SELECT
    'Kaaral Karuvadu', 'Kaaral Karuvadu', 'காரல் கருவாடு', 'kaaral-karuvadu',
    c.id, 225.00, 225.00, 250.00, '500g', 'REGULAR', '', '/assets/products/kaaral-karuvadu.jpg', '', '', true, 'ACTIVE', 50
FROM categories c WHERE c.slug = 'dried-fish'
ON CONFLICT (slug) DO UPDATE SET
    product_name = EXCLUDED.product_name, name_en = EXCLUDED.name_en, name_ta = EXCLUDED.name_ta,
    price = EXCLUDED.price, discount_price = EXCLUDED.discount_price, mrp = EXCLUDED.mrp,
    weight_label = EXCLUDED.weight_label, salt_level = EXCLUDED.salt_level, tags = EXCLUDED.tags,
    image_url = EXCLUDED.image_url, category_id = EXCLUDED.category_id, updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
    product_name, name_en, name_ta, slug, category_id, price, discount_price, mrp,
    weight_label, salt_level, tags, image_url, description_en, description_ta, in_stock, status, stock_quantity
)
SELECT
    'Ooli Karuvadu', 'Ooli Karuvadu', 'ஊளி கருவாடு', 'ooli-karuvadu',
    c.id, 550.00, 550.00, 600.00, '500g', 'REGULAR', 'barracuda', '/assets/products/ooli-karuvadu.jpg', '', '', true, 'ACTIVE', 50
FROM categories c WHERE c.slug = 'dried-fish'
ON CONFLICT (slug) DO UPDATE SET
    product_name = EXCLUDED.product_name, name_en = EXCLUDED.name_en, name_ta = EXCLUDED.name_ta,
    price = EXCLUDED.price, discount_price = EXCLUDED.discount_price, mrp = EXCLUDED.mrp,
    weight_label = EXCLUDED.weight_label, salt_level = EXCLUDED.salt_level, tags = EXCLUDED.tags,
    image_url = EXCLUDED.image_url, category_id = EXCLUDED.category_id, updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
    product_name, name_en, name_ta, slug, category_id, price, discount_price, mrp,
    weight_label, salt_level, tags, image_url, description_en, description_ta, in_stock, status, stock_quantity
)
SELECT
    'Thundu Karuvadu', 'Thundu Karuvadu', 'துண்டு கருவாடு', 'thundu-karuvadu',
    c.id, 550.00, 550.00, 600.00, '500g', 'REGULAR', '', '/assets/products/thundu-karuvadu.jpg', '', '', true, 'ACTIVE', 50
FROM categories c WHERE c.slug = 'dried-fish'
ON CONFLICT (slug) DO UPDATE SET
    product_name = EXCLUDED.product_name, name_en = EXCLUDED.name_en, name_ta = EXCLUDED.name_ta,
    price = EXCLUDED.price, discount_price = EXCLUDED.discount_price, mrp = EXCLUDED.mrp,
    weight_label = EXCLUDED.weight_label, salt_level = EXCLUDED.salt_level, tags = EXCLUDED.tags,
    image_url = EXCLUDED.image_url, category_id = EXCLUDED.category_id, updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
    product_name, name_en, name_ta, slug, category_id, price, discount_price, mrp,
    weight_label, salt_level, tags, image_url, description_en, description_ta, in_stock, status, stock_quantity
)
SELECT
    'Maasi Karuvadu', 'Maasi Karuvadu', 'மாசி கருவாடு', 'maasi-karuvadu',
    c.id, 450.00, 450.00, 500.00, '500g', 'REGULAR', 'tuna, maasi', '/assets/products/maasi-karuvadu.jpg', '', '', true, 'ACTIVE', 50
FROM categories c WHERE c.slug = 'dried-fish'
ON CONFLICT (slug) DO UPDATE SET
    product_name = EXCLUDED.product_name, name_en = EXCLUDED.name_en, name_ta = EXCLUDED.name_ta,
    price = EXCLUDED.price, discount_price = EXCLUDED.discount_price, mrp = EXCLUDED.mrp,
    weight_label = EXCLUDED.weight_label, salt_level = EXCLUDED.salt_level, tags = EXCLUDED.tags,
    image_url = EXCLUDED.image_url, category_id = EXCLUDED.category_id, updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
    product_name, name_en, name_ta, slug, category_id, price, discount_price, mrp,
    weight_label, salt_level, tags, image_url, description_en, description_ta, in_stock, status, stock_quantity
)
SELECT
    'Nagara Karuvadu', 'Nagara Karuvadu', 'நகர கருவாடு', 'nagara-karuvadu',
    c.id, 550.00, 550.00, 600.00, '500g', 'REGULAR', '', '/assets/products/nagara-karuvadu.jpg', '', '', true, 'ACTIVE', 50
FROM categories c WHERE c.slug = 'dried-fish'
ON CONFLICT (slug) DO UPDATE SET
    product_name = EXCLUDED.product_name, name_en = EXCLUDED.name_en, name_ta = EXCLUDED.name_ta,
    price = EXCLUDED.price, discount_price = EXCLUDED.discount_price, mrp = EXCLUDED.mrp,
    weight_label = EXCLUDED.weight_label, salt_level = EXCLUDED.salt_level, tags = EXCLUDED.tags,
    image_url = EXCLUDED.image_url, category_id = EXCLUDED.category_id, updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
    product_name, name_en, name_ta, slug, category_id, price, discount_price, mrp,
    weight_label, salt_level, tags, image_url, description_en, description_ta, in_stock, status, stock_quantity
)
SELECT
    'Panna Karuvadu', 'Panna Karuvadu', 'பண்ணா கருவாடு', 'panna-karuvadu',
    c.id, 550.00, 550.00, 600.00, '500g', 'REGULAR', '', '/assets/products/panna-karuvadu.jpg', '', '', true, 'ACTIVE', 50
FROM categories c WHERE c.slug = 'dried-fish'
ON CONFLICT (slug) DO UPDATE SET
    product_name = EXCLUDED.product_name, name_en = EXCLUDED.name_en, name_ta = EXCLUDED.name_ta,
    price = EXCLUDED.price, discount_price = EXCLUDED.discount_price, mrp = EXCLUDED.mrp,
    weight_label = EXCLUDED.weight_label, salt_level = EXCLUDED.salt_level, tags = EXCLUDED.tags,
    image_url = EXCLUDED.image_url, category_id = EXCLUDED.category_id, updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
    product_name, name_en, name_ta, slug, category_id, price, discount_price, mrp,
    weight_label, salt_level, tags, image_url, description_en, description_ta, in_stock, status, stock_quantity
)
SELECT
    'Poriyal Nethili Karuvadu', 'Poriyal Nethili Karuvadu', 'பொரியல் நெத்திலி கருவாடு', 'poriyal-nethili-karuvadu',
    c.id, 550.00, 550.00, 600.00, NULL, 'NONE', 'nethili, anchovy, salt-less', '/assets/products/poriyal-nethili-karuvadu.jpg', '', '', true, 'ACTIVE', 50
FROM categories c WHERE c.slug = 'dried-fish'
ON CONFLICT (slug) DO UPDATE SET
    product_name = EXCLUDED.product_name, name_en = EXCLUDED.name_en, name_ta = EXCLUDED.name_ta,
    price = EXCLUDED.price, discount_price = EXCLUDED.discount_price, mrp = EXCLUDED.mrp,
    weight_label = EXCLUDED.weight_label, salt_level = EXCLUDED.salt_level, tags = EXCLUDED.tags,
    image_url = EXCLUDED.image_url, category_id = EXCLUDED.category_id, updated_at = CURRENT_TIMESTAMP;

-- [3] Thokku & Curry (all 400 | 450, jar)
INSERT INTO products (
    product_name, name_en, name_ta, slug, category_id, price, discount_price, mrp,
    weight_label, salt_level, tags, image_url, description_en, description_ta, in_stock, status, stock_quantity
)
SELECT
    'Prawn Thokku', 'Prawn Thokku', 'இறால் தொக்கு', 'prawn-thokku',
    c.id, 400.00, 400.00, 450.00, 'Jar', 'REGULAR', 'prawn, thokku', '/assets/products/prawn-thokku.jpg', '', '', true, 'ACTIVE', 50
FROM categories c WHERE c.slug = 'thokku-and-curry'
ON CONFLICT (slug) DO UPDATE SET
    product_name = EXCLUDED.product_name, name_en = EXCLUDED.name_en, name_ta = EXCLUDED.name_ta,
    price = EXCLUDED.price, discount_price = EXCLUDED.discount_price, mrp = EXCLUDED.mrp,
    weight_label = EXCLUDED.weight_label, salt_level = EXCLUDED.salt_level, tags = EXCLUDED.tags,
    image_url = EXCLUDED.image_url, category_id = EXCLUDED.category_id, updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
    product_name, name_en, name_ta, slug, category_id, price, discount_price, mrp,
    weight_label, salt_level, tags, image_url, description_en, description_ta, in_stock, status, stock_quantity
)
SELECT
    'Tuna Fish Curry*', 'Tuna Fish Curry*', 'சூறை மீன் தொக்கு*', 'tuna-fish-curry',
    c.id, 400.00, 400.00, 450.00, 'Jar', 'REGULAR', 'tuna, curry', '/assets/products/tuna-fish-curry.jpg', '', '', true, 'ACTIVE', 50
FROM categories c WHERE c.slug = 'thokku-and-curry'
ON CONFLICT (slug) DO UPDATE SET
    product_name = EXCLUDED.product_name, name_en = EXCLUDED.name_en, name_ta = EXCLUDED.name_ta,
    price = EXCLUDED.price, discount_price = EXCLUDED.discount_price, mrp = EXCLUDED.mrp,
    weight_label = EXCLUDED.weight_label, salt_level = EXCLUDED.salt_level, tags = EXCLUDED.tags,
    image_url = EXCLUDED.image_url, category_id = EXCLUDED.category_id, updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
    product_name, name_en, name_ta, slug, category_id, price, discount_price, mrp,
    weight_label, salt_level, tags, image_url, description_en, description_ta, in_stock, status, stock_quantity
)
SELECT
    'Anchovy Thokku*', 'Anchovy Thokku*', 'நெத்திலி தொக்கு*', 'anchovy-thokku',
    c.id, 400.00, 400.00, 450.00, 'Jar', 'REGULAR', 'anchovy, nethili, thokku', '/assets/products/anchovy-thokku.jpg', '', '', true, 'ACTIVE', 50
FROM categories c WHERE c.slug = 'thokku-and-curry'
ON CONFLICT (slug) DO UPDATE SET
    product_name = EXCLUDED.product_name, name_en = EXCLUDED.name_en, name_ta = EXCLUDED.name_ta,
    price = EXCLUDED.price, discount_price = EXCLUDED.discount_price, mrp = EXCLUDED.mrp,
    weight_label = EXCLUDED.weight_label, salt_level = EXCLUDED.salt_level, tags = EXCLUDED.tags,
    image_url = EXCLUDED.image_url, category_id = EXCLUDED.category_id, updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
    product_name, name_en, name_ta, slug, category_id, price, discount_price, mrp,
    weight_label, salt_level, tags, image_url, description_en, description_ta, in_stock, status, stock_quantity
)
SELECT
    'Sardine Fish Thokku', 'Sardine Fish Thokku', 'மத்தி மீன் தொக்கு', 'sardine-fish-thokku',
    c.id, 400.00, 400.00, 450.00, 'Jar', 'REGULAR', 'sardine, mathi, thokku', '/assets/products/sardine-fish-thokku.jpg', '', '', true, 'ACTIVE', 50
FROM categories c WHERE c.slug = 'thokku-and-curry'
ON CONFLICT (slug) DO UPDATE SET
    product_name = EXCLUDED.product_name, name_en = EXCLUDED.name_en, name_ta = EXCLUDED.name_ta,
    price = EXCLUDED.price, discount_price = EXCLUDED.discount_price, mrp = EXCLUDED.mrp,
    weight_label = EXCLUDED.weight_label, salt_level = EXCLUDED.salt_level, tags = EXCLUDED.tags,
    image_url = EXCLUDED.image_url, category_id = EXCLUDED.category_id, updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
    product_name, name_en, name_ta, slug, category_id, price, discount_price, mrp,
    weight_label, salt_level, tags, image_url, description_en, description_ta, in_stock, status, stock_quantity
)
SELECT
    'Squid Thokku*', 'Squid Thokku*', 'கணவாய் (கடம்பா) தொக்கு*', 'squid-thokku',
    c.id, 400.00, 400.00, 450.00, 'Jar', 'REGULAR', 'squid, thokku', '/assets/products/squid-thokku.jpg', '', '', true, 'ACTIVE', 50
FROM categories c WHERE c.slug = 'thokku-and-curry'
ON CONFLICT (slug) DO UPDATE SET
    product_name = EXCLUDED.product_name, name_en = EXCLUDED.name_en, name_ta = EXCLUDED.name_ta,
    price = EXCLUDED.price, discount_price = EXCLUDED.discount_price, mrp = EXCLUDED.mrp,
    weight_label = EXCLUDED.weight_label, salt_level = EXCLUDED.salt_level, tags = EXCLUDED.tags,
    image_url = EXCLUDED.image_url, category_id = EXCLUDED.category_id, updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
    product_name, name_en, name_ta, slug, category_id, price, discount_price, mrp,
    weight_label, salt_level, tags, image_url, description_en, description_ta, in_stock, status, stock_quantity
)
SELECT
    'Pirandai Thokku*', 'Pirandai Thokku*', 'பிரண்டை தொக்கு*', 'pirandai-thokku',
    c.id, 400.00, 400.00, 450.00, 'Jar', 'REGULAR', 'pirandai, herbal, thokku', '/assets/products/pirandai-thokku.jpg', '', '', true, 'ACTIVE', 50
FROM categories c WHERE c.slug = 'thokku-and-curry'
ON CONFLICT (slug) DO UPDATE SET
    product_name = EXCLUDED.product_name, name_en = EXCLUDED.name_en, name_ta = EXCLUDED.name_ta,
    price = EXCLUDED.price, discount_price = EXCLUDED.discount_price, mrp = EXCLUDED.mrp,
    weight_label = EXCLUDED.weight_label, salt_level = EXCLUDED.salt_level, tags = EXCLUDED.tags,
    image_url = EXCLUDED.image_url, category_id = EXCLUDED.category_id, updated_at = CURRENT_TIMESTAMP;

-- [4] Podi, Sambal & Ready-to-Eat
INSERT INTO products (
    product_name, name_en, name_ta, slug, category_id, price, discount_price, mrp,
    weight_label, salt_level, tags, image_url, description_en, description_ta, in_stock, status, stock_quantity
)
SELECT
    'Nethili Sammanthi Podi*', 'Nethili Sammanthi Podi*', 'நெத்திலி சம்பந்தி பொடி*', 'nethili-sammanthi-podi',
    c.id, 400.00, 400.00, 450.00, NULL, 'REGULAR', 'nethili, podi', '/assets/products/nethili-sammanthi-podi.jpg', '', '', true, 'ACTIVE', 50
FROM categories c WHERE c.slug = 'podi-sambal-and-ready-to-eat'
ON CONFLICT (slug) DO UPDATE SET
    product_name = EXCLUDED.product_name, name_en = EXCLUDED.name_en, name_ta = EXCLUDED.name_ta,
    price = EXCLUDED.price, discount_price = EXCLUDED.discount_price, mrp = EXCLUDED.mrp,
    weight_label = EXCLUDED.weight_label, salt_level = EXCLUDED.salt_level, tags = EXCLUDED.tags,
    image_url = EXCLUDED.image_url, category_id = EXCLUDED.category_id, updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
    product_name, name_en, name_ta, slug, category_id, price, discount_price, mrp,
    weight_label, salt_level, tags, image_url, description_en, description_ta, in_stock, status, stock_quantity
)
SELECT
    'Chennakuni Sambal', 'Chennakuni Sambal', 'சென்னாகுனி சம்பல்', 'chennakuni-sambal',
    c.id, 100.00, 100.00, 120.00, '100g', 'REGULAR', 'baby shrimp, prawn, sambal', '/assets/products/chennakuni-sambal.jpg', '', '', true, 'ACTIVE', 50
FROM categories c WHERE c.slug = 'podi-sambal-and-ready-to-eat'
ON CONFLICT (slug) DO UPDATE SET
    product_name = EXCLUDED.product_name, name_en = EXCLUDED.name_en, name_ta = EXCLUDED.name_ta,
    price = EXCLUDED.price, discount_price = EXCLUDED.discount_price, mrp = EXCLUDED.mrp,
    weight_label = EXCLUDED.weight_label, salt_level = EXCLUDED.salt_level, tags = EXCLUDED.tags,
    image_url = EXCLUDED.image_url, category_id = EXCLUDED.category_id, updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
    product_name, name_en, name_ta, slug, category_id, price, discount_price, mrp,
    weight_label, salt_level, tags, image_url, description_en, description_ta, in_stock, status, stock_quantity
)
SELECT
    'Prawn Idli Podi', 'Prawn Idli Podi', 'இறால் இட்லி பொடி', 'prawn-idli-podi',
    c.id, 100.00, 100.00, 120.00, '100g', 'REGULAR', 'prawn, podi', '/assets/products/prawn-idli-podi.jpg', '', '', true, 'ACTIVE', 50
FROM categories c WHERE c.slug = 'podi-sambal-and-ready-to-eat'
ON CONFLICT (slug) DO UPDATE SET
    product_name = EXCLUDED.product_name, name_en = EXCLUDED.name_en, name_ta = EXCLUDED.name_ta,
    price = EXCLUDED.price, discount_price = EXCLUDED.discount_price, mrp = EXCLUDED.mrp,
    weight_label = EXCLUDED.weight_label, salt_level = EXCLUDED.salt_level, tags = EXCLUDED.tags,
    image_url = EXCLUDED.image_url, category_id = EXCLUDED.category_id, updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
    product_name, name_en, name_ta, slug, category_id, price, discount_price, mrp,
    weight_label, salt_level, tags, image_url, description_en, description_ta, in_stock, status, stock_quantity
)
SELECT
    'Nethili Poriyal', 'Nethili Poriyal', 'நெத்திலி பொறியல்', 'nethili-poriyal',
    c.id, 400.00, 400.00, 450.00, '250g*', 'LIGHT', 'nethili, ready-to-eat', '/assets/products/nethili-poriyal.jpg', '', '', true, 'ACTIVE', 50
FROM categories c WHERE c.slug = 'podi-sambal-and-ready-to-eat'
ON CONFLICT (slug) DO UPDATE SET
    product_name = EXCLUDED.product_name, name_en = EXCLUDED.name_en, name_ta = EXCLUDED.name_ta,
    price = EXCLUDED.price, discount_price = EXCLUDED.discount_price, mrp = EXCLUDED.mrp,
    weight_label = EXCLUDED.weight_label, salt_level = EXCLUDED.salt_level, tags = EXCLUDED.tags,
    image_url = EXCLUDED.image_url, category_id = EXCLUDED.category_id, updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
    product_name, name_en, name_ta, slug, category_id, price, discount_price, mrp,
    weight_label, salt_level, tags, image_url, description_en, description_ta, in_stock, status, stock_quantity
)
SELECT
    'Aayirai Meen Karuvadu Poriyal*', 'Aayirai Meen Karuvadu Poriyal*', 'அயிரை மீன் கருவாடு (பொரியல்)*', 'aayirai-meen-karuvadu-poriyal',
    c.id, 400.00, 400.00, 450.00, NULL, 'REGULAR', 'ready-to-eat, medicinal', '/assets/products/aayirai-meen-karuvadu-poriyal.jpg', '', '', true, 'ACTIVE', 50
FROM categories c WHERE c.slug = 'podi-sambal-and-ready-to-eat'
ON CONFLICT (slug) DO UPDATE SET
    product_name = EXCLUDED.product_name, name_en = EXCLUDED.name_en, name_ta = EXCLUDED.name_ta,
    price = EXCLUDED.price, discount_price = EXCLUDED.discount_price, mrp = EXCLUDED.mrp,
    weight_label = EXCLUDED.weight_label, salt_level = EXCLUDED.salt_level, tags = EXCLUDED.tags,
    image_url = EXCLUDED.image_url, category_id = EXCLUDED.category_id, updated_at = CURRENT_TIMESTAMP;

-- [5] Fish Masala (both 450 | 500)
INSERT INTO products (
    product_name, name_en, name_ta, slug, category_id, price, discount_price, mrp,
    weight_label, salt_level, tags, image_url, description_en, description_ta, in_stock, status, stock_quantity
)
SELECT
    'Fish Curry Masala*', 'Fish Curry Masala*', 'மீன் குழம்பு மசாலா*', 'fish-curry-masala',
    c.id, 450.00, 450.00, 500.00, NULL, 'REGULAR', 'masala, fish curry', '/assets/products/fish-curry-masala.jpg', '', '', true, 'ACTIVE', 50
FROM categories c WHERE c.slug = 'fish-masala'
ON CONFLICT (slug) DO UPDATE SET
    product_name = EXCLUDED.product_name, name_en = EXCLUDED.name_en, name_ta = EXCLUDED.name_ta,
    price = EXCLUDED.price, discount_price = EXCLUDED.discount_price, mrp = EXCLUDED.mrp,
    weight_label = EXCLUDED.weight_label, salt_level = EXCLUDED.salt_level, tags = EXCLUDED.tags,
    image_url = EXCLUDED.image_url, category_id = EXCLUDED.category_id, updated_at = CURRENT_TIMESTAMP;

INSERT INTO products (
    product_name, name_en, name_ta, slug, category_id, price, discount_price, mrp,
    weight_label, salt_level, tags, image_url, description_en, description_ta, in_stock, status, stock_quantity
)
SELECT
    'Fish Fry Masala*', 'Fish Fry Masala*', 'மீன் வறுவல் மசாலா*', 'fish-fry-masala',
    c.id, 450.00, 450.00, 500.00, NULL, 'REGULAR', 'masala, fish fry', '/assets/products/fish-fry-masala.jpg', '', '', true, 'ACTIVE', 50
FROM categories c WHERE c.slug = 'fish-masala'
ON CONFLICT (slug) DO UPDATE SET
    product_name = EXCLUDED.product_name, name_en = EXCLUDED.name_en, name_ta = EXCLUDED.name_ta,
    price = EXCLUDED.price, discount_price = EXCLUDED.discount_price, mrp = EXCLUDED.mrp,
    weight_label = EXCLUDED.weight_label, salt_level = EXCLUDED.salt_level, tags = EXCLUDED.tags,
    image_url = EXCLUDED.image_url, category_id = EXCLUDED.category_id, updated_at = CURRENT_TIMESTAMP;
