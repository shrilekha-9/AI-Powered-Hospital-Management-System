package com.github.anjalin.hospitalManagement.service;

import com.github.anjalin.hospitalManagement.entity.InventoryItem;
import com.github.anjalin.hospitalManagement.repository.InventoryItemRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PharmacyService {

    private final InventoryItemRepository inventoryItemRepository;
    private final com.github.anjalin.hospitalManagement.repository.PrescriptionRepository prescriptionRepository;
    private final List<NotificationService> notificationServices;

    public List<com.github.anjalin.hospitalManagement.entity.Prescription> getPendingPrescriptions() {
        return prescriptionRepository.findAll().stream()
                .filter(p -> p.isActive())
                .toList();
    }

    public List<InventoryItem> getAllInventory() {
        return inventoryItemRepository.findAll();
    }

    public List<InventoryItem> getLowStockAlerts() {
        return inventoryItemRepository.findLowStockItems();
    }

    @Transactional
    public InventoryItem receiveStock(Long itemId, int quantity, String newBatch, java.time.LocalDate newExpiry) {
        if (itemId == null) throw new IllegalArgumentException("Item ID cannot be null");
        InventoryItem item = inventoryItemRepository.findById(itemId)
                .orElseThrow(() -> new RuntimeException("Item not found"));
        
        item.setCurrentStock(item.getCurrentStock() + quantity);
        if (newBatch != null) item.setBatchNumber(newBatch);
        if (newExpiry != null) item.setExpiryDate(newExpiry);
        
        return inventoryItemRepository.save(item);
    }
    
    @Transactional
    public void consumeStock(Long itemId, int quantity) {
        if (itemId == null) throw new IllegalArgumentException("Item ID cannot be null");
        InventoryItem item = inventoryItemRepository.findById(itemId)
                .orElseThrow(() -> new RuntimeException("Item not found"));
                
        if (item.getCurrentStock() < quantity) {
            throw new RuntimeException("Insufficient stock for " + item.getName());
        }
        
        item.setCurrentStock(item.getCurrentStock() - quantity);
        inventoryItemRepository.save(item);
        
        // Auto-reorder alert
        if (item.getCurrentStock() <= item.getMinimumStockLevel()) {
             // In a real application, you might trigger a Purchase Order here
             for (NotificationService notificationService : notificationServices) {
                  // Broadcast to admins/pharmacists
                  notificationService.notifyUser(1L, "LOW STOCK ALERT: " + item.getName() + " has fallen below the minimum threshold.");
             }
        }
    }
}
