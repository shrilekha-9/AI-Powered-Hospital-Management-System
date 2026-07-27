package com.github.anjalin.hospitalManagement.service;

import com.github.anjalin.hospitalManagement.entity.Invoice;
import com.github.anjalin.hospitalManagement.entity.InvoiceLineItem;
import com.github.anjalin.hospitalManagement.entity.Insurance;
import com.github.anjalin.hospitalManagement.repository.InvoiceRepository;
import com.github.anjalin.hospitalManagement.repository.InsuranceRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;



@Service
@RequiredArgsConstructor
public class BillingService {

    private final InvoiceRepository invoiceRepository;
    private final InsuranceRepository insuranceRepository;

    @Transactional
    public Invoice calculateInvoiceTotal(Long invoiceId) {
        if (invoiceId == null) throw new IllegalArgumentException("Invoice ID cannot be null");
        Invoice invoice = invoiceRepository.findById(invoiceId)
                .orElseThrow(() -> new RuntimeException("Invoice not found"));

        double totalAmount = 0.0;
        if (invoice.getLineItems() != null) {
            for (InvoiceLineItem item : invoice.getLineItems()) {
                double itemTotal = item.getQuantity() * item.getUnitPrice();
                item.setTotalAmount(itemTotal);
                totalAmount += itemTotal;
            }
        }
        
        invoice.setTotalAmount(totalAmount);
        double net = totalAmount - (invoice.getDiscount() != null ? invoice.getDiscount() : 0.0);
        invoice.setNetAmount(Math.max(0, net));
        
        return invoiceRepository.save(invoice);
    }
    
    @Transactional
    public Insurance submitInsuranceClaim(Long insuranceId, Double amount) {
        if (insuranceId == null) throw new IllegalArgumentException("Insurance ID cannot be null");
        Insurance insurance = insuranceRepository.findById(insuranceId)
                .orElseThrow(() -> new RuntimeException("Insurance not found"));
                
        insurance.setClaimStatus("SUBMITTED");
        insurance.setLastClaimAmount(amount);
        return insuranceRepository.save(insurance);
    }
    
    @Transactional
    public Insurance processInsuranceClaim(Long insuranceId, boolean approved, Double approvedAmount) {
        if (insuranceId == null) throw new IllegalArgumentException("Insurance ID cannot be null");
        Insurance insurance = insuranceRepository.findById(insuranceId)
                .orElseThrow(() -> new RuntimeException("Insurance not found"));
                
        if (approved) {
            insurance.setClaimStatus("APPROVED");
            insurance.setApprovedClaimAmount(approvedAmount);
        } else {
            insurance.setClaimStatus("REJECTED");
            insurance.setApprovedClaimAmount(0.0);
        }
        
        return insuranceRepository.save(insurance);
    }
}
