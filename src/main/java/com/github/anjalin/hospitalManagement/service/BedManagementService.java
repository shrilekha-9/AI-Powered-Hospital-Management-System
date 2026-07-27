package com.github.anjalin.hospitalManagement.service;

import com.github.anjalin.hospitalManagement.entity.Bed;
import com.github.anjalin.hospitalManagement.entity.Room;
import com.github.anjalin.hospitalManagement.entity.Ward;
import com.github.anjalin.hospitalManagement.entity.type.BedStatus;
import com.github.anjalin.hospitalManagement.repository.BedRepository;
import com.github.anjalin.hospitalManagement.repository.RoomRepository;
import com.github.anjalin.hospitalManagement.repository.WardRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Objects;

@Service
@RequiredArgsConstructor
public class BedManagementService {
    private final WardRepository wardRepository;
    private final RoomRepository roomRepository;
    private final BedRepository bedRepository;

    public List<Ward> getAllWards() {
        return wardRepository.findAll();
    }

    public Ward createWard(Ward ward) {
        return wardRepository.save(Objects.requireNonNull(ward, "Ward cannot be null"));
    }

    public List<Room> getRoomsByWard(long wardId) {
        Ward ward = wardRepository.findById(wardId)
                .orElseThrow(() -> new RuntimeException("Ward not found"));
        return ward.getRooms();
    }

    public Room createRoom(long wardId, Room room) {
        Ward ward = wardRepository.findById(wardId)
                .orElseThrow(() -> new RuntimeException("Ward not found"));
        room.setWard(ward);
        return roomRepository.save(room);
    }

    public List<Bed> getBedsByRoom(long roomId) {
        return bedRepository.findByRoomId(roomId);
    }

    public Bed createBed(long roomId, Bed bed) {
        Room room = roomRepository.findById(roomId)
                .orElseThrow(() -> new RuntimeException("Room not found"));
        bed.setRoom(room);
        if(bed.getStatus() == null) {
            bed.setStatus(BedStatus.AVAILABLE);
        }
        return bedRepository.save(bed);
    }

    public Bed updateBedStatus(long bedId, BedStatus status) {
        Bed bed = bedRepository.findById(bedId)
                .orElseThrow(() -> new RuntimeException("Bed not found"));
        bed.setStatus(status);
        return bedRepository.save(bed);
    }
}
