package com.github.anjalin.hospitalManagement.controller;

import com.github.anjalin.hospitalManagement.entity.Invoice;
import com.github.anjalin.hospitalManagement.entity.Patient;
import com.github.anjalin.hospitalManagement.repository.InvoiceRepository;
import com.github.anjalin.hospitalManagement.repository.PatientRepository;
import com.lowagie.text.Document;
import com.lowagie.text.DocumentException;
import com.lowagie.text.Font;
import com.lowagie.text.FontFactory;
import com.lowagie.text.PageSize;
import com.lowagie.text.Paragraph;
import com.lowagie.text.Phrase;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.io.IOException;
import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;

@RestController
@RequestMapping("/reports")
@RequiredArgsConstructor
public class ReportController {

    private final PatientRepository patientRepository;
    private final InvoiceRepository invoiceRepository;

    @GetMapping("/patients/pdf")
    @PreAuthorize("hasAnyRole('ADMIN', 'RECEPTIONIST')")
    public void exportPatientsToPDF(HttpServletResponse response) throws DocumentException, IOException {
        response.setContentType("application/pdf");
        DateFormat dateFormatter = new SimpleDateFormat("yyyy-MM-dd_HH:mm:ss");
        String currentDateTime = dateFormatter.format(new Date());

        String headerKey = "Content-Disposition";
        String headerValue = "attachment; filename=patients_" + currentDateTime + ".pdf";
        response.setHeader(headerKey, headerValue);

        List<Patient> listPatients = patientRepository.findAll();

        Document document = new Document(PageSize.A4);
        PdfWriter.getInstance(document, response.getOutputStream());

        document.open();
        Font font = FontFactory.getFont(FontFactory.HELVETICA_BOLD);
        font.setSize(18);

        Paragraph p = new Paragraph("List of Patients", font);
        p.setAlignment(Paragraph.ALIGN_CENTER);

        document.add(p);

        PdfPTable table = new PdfPTable(4);
        table.setWidthPercentage(100f);
        table.setWidths(new float[] {1.5f, 3.5f, 3.0f, 3.0f});
        table.setSpacingBefore(10);

        PdfPCell cell = new PdfPCell();
        cell.setPadding(5);
        
        Font font2 = FontFactory.getFont(FontFactory.HELVETICA);

        cell.setPhrase(new Phrase("Patient ID", font2));
        table.addCell(cell);
        cell.setPhrase(new Phrase("Email", font2));
        table.addCell(cell);
        cell.setPhrase(new Phrase("Age", font2));
        table.addCell(cell);
        cell.setPhrase(new Phrase("Blood Group", font2));
        table.addCell(cell);

        for (Patient patient : listPatients) {
            table.addCell(String.valueOf(patient.getId()));
            table.addCell(patient.getUser() != null ? patient.getUser().getUsername() : "N/A");
            table.addCell(patient.getBirthDate() != null ? String.valueOf(java.time.Period.between(patient.getBirthDate(), java.time.LocalDate.now()).getYears()) : "N/A");
            table.addCell(patient.getBloodGroup() != null ? patient.getBloodGroup().name() : "N/A");
        }

        document.add(table);
        document.close();
    }

    @GetMapping("/invoices/excel")
    @PreAuthorize("hasAnyRole('ADMIN', 'RECEPTIONIST')")
    public void exportInvoicesToExcel(HttpServletResponse response) throws IOException {
        response.setContentType("application/octet-stream");
        DateFormat dateFormatter = new SimpleDateFormat("yyyy-MM-dd_HH:mm:ss");
        String currentDateTime = dateFormatter.format(new Date());

        String headerKey = "Content-Disposition";
        String headerValue = "attachment; filename=invoices_" + currentDateTime + ".xlsx";
        response.setHeader(headerKey, headerValue);

        List<Invoice> listInvoices = invoiceRepository.findAll();

        Workbook workbook = new XSSFWorkbook();
        Sheet sheet = workbook.createSheet("Invoices");
        Row headerRow = sheet.createRow(0);

        headerRow.createCell(0).setCellValue("Invoice ID");
        headerRow.createCell(1).setCellValue("Patient ID");
        headerRow.createCell(2).setCellValue("Total Amount");
        headerRow.createCell(3).setCellValue("Status");
        headerRow.createCell(4).setCellValue("Issue Date");

        int rowCount = 1;

        for (Invoice invoice : listInvoices) {
            Row row = sheet.createRow(rowCount++);
            row.createCell(0).setCellValue(invoice.getId());
            row.createCell(1).setCellValue(invoice.getPatient() != null ? invoice.getPatient().getId() : 0);
            row.createCell(2).setCellValue(invoice.getTotalAmount());
            row.createCell(3).setCellValue(invoice.getStatus());
            row.createCell(4).setCellValue(invoice.getIssueDate() != null ? invoice.getIssueDate().toString() : "");
        }

        workbook.write(response.getOutputStream());
        workbook.close();
    }
}
