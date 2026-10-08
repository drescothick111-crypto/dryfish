package com.dryfishstore.repository;

import com.dryfishstore.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CategoryRepository extends JpaRepository<Category, Long> {
    List<Category> findByStatus(Category.CategoryStatus status);
    List<Category> findByStatusOrderBySortOrderAsc(Category.CategoryStatus status);
    Optional<Category> findByName(String name);
    Optional<Category> findBySlug(String slug);
}
