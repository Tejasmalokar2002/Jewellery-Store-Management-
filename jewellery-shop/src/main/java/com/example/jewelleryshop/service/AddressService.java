package com.example.jewelleryshop.service;

import com.example.jewelleryshop.domain.Address;
import com.example.jewelleryshop.domain.User;
import com.example.jewelleryshop.dto.AddressDTO;
import com.example.jewelleryshop.mapper.AddressMapper;
import com.example.jewelleryshop.repository.AddressRepository;
import com.example.jewelleryshop.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class AddressService {

    @Autowired
    private AddressRepository addressRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private AddressMapper addressMapper;

    public AddressDTO createAddress(AddressDTO addressDTO) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));

        Address address = addressMapper.toEntity(addressDTO);
        address.setUser(user);

        // If it's the first address, set as default
        if (addressRepository.findByUser(user).isEmpty()) {
            address.setDefault(true);
        }

        return addressMapper.toDto(addressRepository.save(address));
    }

    public List<AddressDTO> getAddresses() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        return addressRepository.findByUser(user).stream()
                .map(addressMapper::toDto)
                .collect(Collectors.toList());
    }

    public AddressDTO updateAddress(Long id, AddressDTO addressDTO) {
        Address existingAddress = addressRepository.findById(id).orElseThrow(() -> new RuntimeException("Address not found"));
        existingAddress.setAddressLine(addressDTO.getAddressLine());
        existingAddress.setCity(addressDTO.getCity());
        existingAddress.setState(addressDTO.getState());
        existingAddress.setPostalCode(addressDTO.getPostalCode());
        existingAddress.setCountry(addressDTO.getCountry());
        existingAddress.setDefault(addressDTO.isDefault());
        return addressMapper.toDto(addressRepository.save(existingAddress));
    }

    public void deleteAddress(Long id) {
        addressRepository.deleteById(id);
    }

    public AddressDTO setAsDefault(Long id) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));

        // Unset current default
        addressRepository.findByUserAndIsDefault(user, true).ifPresent(address -> {
            address.setDefault(false);
            addressRepository.save(address);
        });

        // Set new default
        Address address = addressRepository.findById(id).orElseThrow(() -> new RuntimeException("Address not found"));
        address.setDefault(true);
        return addressMapper.toDto(addressRepository.save(address));
    }
}
