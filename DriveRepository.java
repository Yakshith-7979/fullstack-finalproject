package com.reliefconnect.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.reliefconnect.backend.entity.Donation;
import com.reliefconnect.backend.repository.DonationRepository;

@RestController
@RequestMapping("/api/donations")
@CrossOrigin("*")
public class DonationController {

    @Autowired
    private DonationRepository donationRepository;

    @PostMapping
    public Donation addDonation(@RequestBody Donation donation) {
        donation.setStatus("Pending pickup");
        return donationRepository.save(donation);
    }

    @GetMapping
    public List<Donation> getAllDonations() {
        return donationRepository.findAll();
    }

    @PutMapping("/{id}")
    public Donation updateDonation(@PathVariable Long id, @RequestBody Donation donation) {
        Donation d = donationRepository.findById(id).orElseThrow();
        if (donation.getStatus() != null) d.setStatus(donation.getStatus());
        if (donation.getDonorName() != null) d.setDonorName(donation.getDonorName());
        if (donation.getItemName() != null) d.setItemName(donation.getItemName());
        if (donation.getCategory() != null) d.setCategory(donation.getCategory());
        if (donation.getQuantity() != 0) d.setQuantity(donation.getQuantity());
        if (donation.getCondition() != null) d.setCondition(donation.getCondition());
        if (donation.getDriveId() != null) d.setDriveId(donation.getDriveId());
        if (donation.getNotes() != null) d.setNotes(donation.getNotes());
        return donationRepository.save(d);
    }

    @DeleteMapping("/{id}")
    public void deleteDonation(@PathVariable Long id) {
        donationRepository.deleteById(id);
    }
}