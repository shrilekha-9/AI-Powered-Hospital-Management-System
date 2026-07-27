package com.github.anjalin.hospitalManagement.repository;

import com.github.anjalin.hospitalManagement.entity.InventoryItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface InventoryItemRepository extends JpaRepository<InventoryItem, Long> {

    @Query("SELECT i FROM InventoryItem i WHERE i.currentStock <= i.minimumStockLevel")
    List<InventoryItem> findLowStockItems();

    List<InventoryItem> findByCategory(String category);

    @Query("SELECT i FROM InventoryItem i WHERE i.expiryDate IS NOT NULL AND i.expiryDate <= :date")
    List<InventoryItem> findExpiringItemsBefore(@org.springframework.data.repository.query.Param("date") java.time.LocalDate date);
}
