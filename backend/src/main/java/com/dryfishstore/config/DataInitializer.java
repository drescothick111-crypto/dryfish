package com.dryfishstore.config;

import com.dryfishstore.entity.Category;
import com.dryfishstore.entity.Product;
import com.dryfishstore.entity.User;
import com.dryfishstore.repository.CategoryRepository;
import com.dryfishstore.repository.ProductRepository;
import com.dryfishstore.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;

@Configuration
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.security.admin.email:admin@dryfishstore.com}")
    private String adminEmail;

    @Value("${app.security.admin.phone:9999999999}")
    private String adminPhone;

    @Value("${app.security.admin.name:Admin}")
    private String adminName;

    @Value("${app.security.admin.password:Admin@123}")
    private String adminPassword;

    @Override
    public void run(String... args) {
        ensureAdmin();
        seedCategories();
        seedProducts();
    }

    private void ensureAdmin() {
        String email = adminEmail.trim().toLowerCase();
        User admin = userRepository.findByEmail(email)
            .or(() -> userRepository.findByPhone(adminPhone))
            .orElse(null);

        if (admin == null) {
            admin = User.builder()
                .name(adminName)
                .email(email)
                .phone(adminPhone)
                .password(passwordEncoder.encode(adminPassword))
                .role(User.UserRole.ADMIN)
                .status(User.UserStatus.ACTIVE)
                .authProvider(User.AuthProvider.EMAIL)
                .build();
            userRepository.save(admin);
            log.info("Admin user created: {}", email);
        } else {
            boolean changed = false;
            if (admin.getRole() != User.UserRole.ADMIN) {
                admin.setRole(User.UserRole.ADMIN);
                changed = true;
            }
            if (admin.getEmail() == null) {
                admin.setEmail(email);
                changed = true;
            }
            if (admin.getPassword() == null || admin.getPassword().isBlank()) {
                admin.setPassword(passwordEncoder.encode(adminPassword));
                changed = true;
            }
            if (changed) {
                userRepository.save(admin);
                log.info("Admin user updated: {}", email);
            }
        }
        log.info("Admin login: {} / (password from app.security.admin.password)", email);
    }

    private void seedCategories() {
        upsertCategory("Pattarai Karuvadu", "Pattarai Karuvadu", "பட்டறை கருவாடு", "pattarai-karuvadu", 1, "Traditional wood-cured dry fish from Rameswaram");
        upsertCategory("Dried Fish", "Dried Fish", "கருவாடு", "dried-fish", 2, "Authentic sun-dried coastal seafood");
        upsertCategory("Thokku & Curry", "Thokku & Curry", "தொக்கு", "thokku-and-curry", 3, "Flavor-packed seafood thokku and rich curry delicacies");
        upsertCategory("Podi, Sambal & Ready-to-Eat", "Podi, Sambal & Ready-to-Eat", "பொடி & சம்பல்", "podi-sambal-and-ready-to-eat", 4, "Ready to eat podi, crispy poriyal and authentic sambals");
        upsertCategory("Fish Masala", "Fish Masala", "மீன் மசாலா", "fish-masala", 5, "Special handcrafted coastal fish curry & fry masalas");
        log.info("Categories seeded/upserted successfully");
    }

    private Category upsertCategory(String name, String nameEn, String nameTa, String slug, int sortOrder, String description) {
        Category cat = categoryRepository.findBySlug(slug)
            .or(() -> categoryRepository.findByName(name))
            .orElseGet(() -> Category.builder().name(name).build());
        cat.setName(name);
        cat.setNameEn(nameEn);
        cat.setNameTa(nameTa);
        cat.setSlug(slug);
        cat.setSortOrder(sortOrder);
        cat.setDescription(description);
        cat.setStatus(Category.CategoryStatus.ACTIVE);
        return categoryRepository.save(cat);
    }

    @Transactional
    public void seedProducts() {
        Category pattarai = categoryRepository.findBySlug("pattarai-karuvadu").orElse(null);
        Category driedFish = categoryRepository.findBySlug("dried-fish").orElse(null);
        Category thokku = categoryRepository.findBySlug("thokku-and-curry").orElse(null);
        Category podiSambal = categoryRepository.findBySlug("podi-sambal-and-ready-to-eat").orElse(null);
        Category fishMasala = categoryRepository.findBySlug("fish-masala").orElse(null);

        // [1] Pattarai Karuvadu
        upsertProduct("Pattarai Vanjaram Neimeen Karuvadu", "பட்டறை வஞ்சிரம் நெய்மீன் கருவாடு", "pattarai-vanjaram-neimeen-karuvadu",
            pattarai, new BigDecimal("1050.00"), new BigDecimal("1100.00"), null, "REGULAR", "seer fish", 50);
        upsertProduct("Pattarai Paarai Karuvadu", "பட்டறை பாறை கருவாடு", "pattarai-paarai-karuvadu",
            pattarai, new BigDecimal("600.00"), new BigDecimal("650.00"), null, "REGULAR", null, 50);
        upsertProduct("Katta Karuvadu", "கட்டா கருவாடு", "katta-karuvadu",
            pattarai, new BigDecimal("600.00"), new BigDecimal("650.00"), "500g", "REGULAR", null, 50);
        upsertProduct("Vilaimeen Karuvadu", "விலைமீன் கருவாடு", "vilaimeen-karuvadu",
            pattarai, new BigDecimal("600.00"), new BigDecimal("650.00"), "500g", "REGULAR", null, 50);
        upsertProduct("Pattarai Thadiyan Karuvadu", "பட்டறை தடியன் கருவாடு", "pattarai-thadiyan-karuvadu",
            pattarai, new BigDecimal("550.00"), new BigDecimal("600.00"), null, "REGULAR", null, 50);

        // [2] Dried Fish
        upsertProduct("Sa Vaalai Karuvadu", "சா வாலை கருவாடு", "sa-vaalai-karuvadu",
            driedFish, new BigDecimal("600.00"), new BigDecimal("650.00"), "500g", "LIGHT", null, 50);
        upsertProduct("Thirukkai Karuvadu (Stingray)", "திருக்கை கருவாடு", "thirukkai-karuvadu-stingray",
            driedFish, new BigDecimal("600.00"), new BigDecimal("650.00"), null, "REGULAR", "stingray", 50);
        upsertProduct("Paal Sura", "பால் சுறா", "paal-sura",
            driedFish, new BigDecimal("600.00"), new BigDecimal("650.00"), "500g", "REGULAR", "shark", 50);
        upsertProduct("Goa Nethili (Paal)", "கோவா நெத்திலி (பால்)", "goa-nethili-paal",
            driedFish, new BigDecimal("600.00"), new BigDecimal("650.00"), null, "LIGHT", "nethili, anchovy", 50);
        upsertProduct("Kozhi Karuvadu (Chicken Fish)*", "கோழி கருவாடு", "kozhi-karuvadu-chicken-fish",
            driedFish, new BigDecimal("450.00"), new BigDecimal("500.00"), null, "REGULAR", null, 50);
        upsertProduct("Maavula Karuvadu", "மாவுலா கருவாடு", "maavula-karuvadu",
            driedFish, new BigDecimal("550.00"), new BigDecimal("600.00"), "500g", "REGULAR", null, 50);
        upsertProduct("Mathi (Saalai) Karuvadu", "மத்தி (சாளை) கருவாடு", "mathi-saalai-karuvadu",
            driedFish, new BigDecimal("250.00"), new BigDecimal("300.00"), null, "REGULAR", "sardine", 50);
        upsertProduct("Kilathi (Neimeen) Karuvadu", "கிளாத்தி (நெய்மீன்) கருவாடு", "kilathi-neimeen-karuvadu",
            driedFish, new BigDecimal("550.00"), new BigDecimal("600.00"), null, "REGULAR", null, 50);
        upsertProduct("Aayirai Meen Karuvadu", "அயிரை மீன் கருவாடு", "aayirai-meen-karuvadu",
            driedFish, new BigDecimal("450.00"), new BigDecimal("500.00"), null, "REGULAR", "medicinal", 50);
        upsertProduct("Kaaral Karuvadu", "காரல் கருவாடு", "kaaral-karuvadu",
            driedFish, new BigDecimal("225.00"), new BigDecimal("250.00"), "500g", "REGULAR", null, 50);
        upsertProduct("Ooli Karuvadu", "ஊளி கருவாடு", "ooli-karuvadu",
            driedFish, new BigDecimal("550.00"), new BigDecimal("600.00"), "500g", "REGULAR", "barracuda", 50);
        upsertProduct("Thundu Karuvadu", "துண்டு கருவாடு", "thundu-karuvadu",
            driedFish, new BigDecimal("550.00"), new BigDecimal("600.00"), "500g", "REGULAR", null, 50);
        upsertProduct("Maasi Karuvadu", "மாசி கருவாடு", "maasi-karuvadu",
            driedFish, new BigDecimal("450.00"), new BigDecimal("500.00"), "500g", "REGULAR", "tuna, maasi", 50);
        upsertProduct("Nagara Karuvadu", "நகர கருவாடு", "nagara-karuvadu",
            driedFish, new BigDecimal("550.00"), new BigDecimal("600.00"), "500g", "REGULAR", null, 50);
        upsertProduct("Panna Karuvadu", "பண்ணா கருவாடு", "panna-karuvadu",
            driedFish, new BigDecimal("550.00"), new BigDecimal("600.00"), "500g", "REGULAR", null, 50);
        upsertProduct("Poriyal Nethili Karuvadu", "பொரியல் நெத்திலி கருவாடு", "poriyal-nethili-karuvadu",
            driedFish, new BigDecimal("550.00"), new BigDecimal("600.00"), null, "NONE", "nethili, anchovy, salt-less", 50);

        // [3] Thokku & Curry (all 400 | 450, jar)
        upsertProduct("Prawn Thokku", "இறால் தொக்கு", "prawn-thokku",
            thokku, new BigDecimal("400.00"), new BigDecimal("450.00"), "Jar", "REGULAR", "prawn, thokku", 50);
        upsertProduct("Tuna Fish Curry*", "சூறை மீன் தொக்கு*", "tuna-fish-curry",
            thokku, new BigDecimal("400.00"), new BigDecimal("450.00"), "Jar", "REGULAR", "tuna, curry", 50);
        upsertProduct("Anchovy Thokku*", "நெத்திலி தொக்கு*", "anchovy-thokku",
            thokku, new BigDecimal("400.00"), new BigDecimal("450.00"), "Jar", "REGULAR", "anchovy, nethili, thokku", 50);
        upsertProduct("Sardine Fish Thokku", "மத்தி மீன் தொக்கு", "sardine-fish-thokku",
            thokku, new BigDecimal("400.00"), new BigDecimal("450.00"), "Jar", "REGULAR", "sardine, mathi, thokku", 50);
        upsertProduct("Squid Thokku*", "கணவாய் (கடம்பா) தொக்கு*", "squid-thokku",
            thokku, new BigDecimal("400.00"), new BigDecimal("450.00"), "Jar", "REGULAR", "squid, thokku", 50);
        upsertProduct("Pirandai Thokku*", "பிரண்டை தொக்கு*", "pirandai-thokku",
            thokku, new BigDecimal("400.00"), new BigDecimal("450.00"), "Jar", "REGULAR", "pirandai, herbal, thokku", 50);

        // [4] Podi, Sambal & Ready-to-Eat
        upsertProduct("Nethili Sammanthi Podi*", "நெத்திலி சம்பந்தி பொடி*", "nethili-sammanthi-podi",
            podiSambal, new BigDecimal("400.00"), new BigDecimal("450.00"), null, "REGULAR", "nethili, podi", 50);
        upsertProduct("Chennakuni Sambal", "சென்னாகுனி சம்பல்", "chennakuni-sambal",
            podiSambal, new BigDecimal("100.00"), new BigDecimal("120.00"), "100g", "REGULAR", "baby shrimp, prawn, sambal", 50);
        upsertProduct("Prawn Idli Podi", "இறால் இட்லி பொடி", "prawn-idli-podi",
            podiSambal, new BigDecimal("100.00"), new BigDecimal("120.00"), "100g", "REGULAR", "prawn, podi", 50);
        upsertProduct("Nethili Poriyal", "நெத்திலி பொறியல்", "nethili-poriyal",
            podiSambal, new BigDecimal("400.00"), new BigDecimal("450.00"), "250g*", "LIGHT", "nethili, ready-to-eat", 50);
        upsertProduct("Aayirai Meen Karuvadu Poriyal*", "அயிரை மீன் கருவாடு (பொரியல்)*", "aayirai-meen-karuvadu-poriyal",
            podiSambal, new BigDecimal("400.00"), new BigDecimal("450.00"), null, "REGULAR", "ready-to-eat, medicinal", 50);

        // [5] Fish Masala (both 450 | 500)
        upsertProduct("Fish Curry Masala*", "மீன் குழம்பு மசாலா*", "fish-curry-masala",
            fishMasala, new BigDecimal("450.00"), new BigDecimal("500.00"), null, "REGULAR", "masala, fish curry", 50);
        upsertProduct("Fish Fry Masala*", "மீன் வறுவல் மசாலா*", "fish-fry-masala",
            fishMasala, new BigDecimal("450.00"), new BigDecimal("500.00"), null, "REGULAR", "masala, fish fry", 50);

        log.info("Catalog products seeded/upserted successfully!");
    }

    private void upsertProduct(String nameEn, String nameTa, String slug, Category category,
                               BigDecimal price, BigDecimal mrp, String weightLabel,
                               String saltLevel, String tags, int stock) {
        Product product = productRepository.findBySlug(slug)
            .orElseGet(() -> Product.builder().slug(slug).build());

        product.setProductName(nameEn);
        product.setNameEn(nameEn);
        product.setNameTa(nameTa);
        product.setSlug(slug);
        product.setCategory(category);
        product.setPrice(price);
        product.setDiscountPrice(price);
        product.setMrp(mrp);
        product.setWeightLabel(weightLabel);
        product.setSaltLevel(saltLevel != null ? saltLevel : "REGULAR");
        product.setTags(tags != null ? tags : "");
        product.setImageUrl("/assets/products/" + slug + ".jpg");
        product.setDescriptionEn("");
        product.setDescriptionTa("");
        product.setDescription("");
        product.setInStock(true);
        product.setStatus(Product.ProductStatus.ACTIVE);
        if (product.getStockQuantity() == null || product.getStockQuantity() == 0) {
            product.setStockQuantity(stock);
        }
        if (product.getRating() == null || product.getRating() == 0.0) {
            product.setRating(4.8);
            product.setRatingCount(24);
        }
        productRepository.save(product);
    }
}
