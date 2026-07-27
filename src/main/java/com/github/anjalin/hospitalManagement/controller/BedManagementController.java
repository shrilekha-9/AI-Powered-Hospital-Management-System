package com.github.anjalin.hospitalManagement.controller;

import com.github.anjalin.hospitalManagement.entity.Bed;
import com.github.anjalin.hospitalManagement.entity.Room;
import com.github.anjalin.hospitalManagement.entity.Ward;
import com.github.anjalin.hospitalManagement.entity.type.BedStatus;
import com.github.anjalin.hospitalManagement.service.BedManagementService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/beds")
@RequiredArgsConstructor
public class BedManagementController {
    
    private final BedManagementService bedManagementService;

    @GetMapping("/wards")
    public ResponseEntity<List<Ward>> getAllWards() {
        return ResponseEntity.ok(bedManagementService.getAllWards());
    }

    @PostMapping("/wards")
    public ResponseEntity<Ward> createWard(@RequestBody Ward ward) {
        return ResponseEntity.ok(bedManagementService.createWard(ward));
    }

    @GetMapping("/wards/{wardId}/rooms")
    public ResponseEntity<List<Room>> getRoomsByWard(@PathVariable Long wardId) {
        return ResponseEntity.ok(bedManagementService.getRoomsByWard(wardId));
    }

    @PostMapping("/wards/{wardId}/rooms")
    public ResponseEntity<Room> createRoom(@PathVariable Long wardId, @RequestBody Room room) {
        return ResponseEntity.ok(bedManagementService.createRoom(wardId, room));
    }

    @GetMapping("/rooms/{roomId}/beds")
    public ResponseEntity<List<Bed>> getBedsByRoom(@PathVariable Long roomId) {
        return ResponseEntity.ok(bedManagementService.getBedsByRoom(roomId));
    }

    @PostMapping("/rooms/{roomId}/beds")
    public ResponseEntity<Bed> createBed(@PathVariable Long roomId, @RequestBody Bed bed) {
        return ResponseEntity.ok(bedManagementService.createBed(roomId, bed));
    }
    
    @PatchMapping("/{bedId}/status")
    public ResponseEntity<Bed> updateBedStatus(@PathVariable Long bedId, @RequestBody Map<String, String> body) {
        BedStatus status = BedStatus.valueOf(body.get("status").toUpperCase());
        return ResponseEntity.ok(bedManagementService.updateBedStatus(bedId, status));
    }
}
