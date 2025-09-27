package com.example.demo.controller;

import com.example.demo.exceptions.UserNotFoundException;
import com.example.demo.model.UserModel;
import com.example.demo.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/students")

public class UserController {
    @Autowired
    private UserRepository userRepository;

    @PostMapping("/adduser")
    public UserModel createUser(@RequestBody UserModel userModel){
        return userRepository.save(userModel);
    }
    @GetMapping("/getallusers")
    public List<UserModel> getAllUsers(){
        return userRepository.findAll();
    }
    @GetMapping("/{id}")
    public UserModel getUserById(@PathVariable Long id){
        return userRepository.findById(id).orElseThrow(() -> new UserNotFoundException(id));
    }
    @PutMapping("/update/{id}")
    public UserModel updateUserById(@PathVariable Long id, @RequestBody UserModel user) {
        return userRepository.findById(id)
                .map(userModel -> {
                    userModel.setName(user.getName());
                    userModel.setAge(user.getAge());
                    userModel.setEmail(user.getEmail());
                    userModel.setDepartment(user.getDepartment());
                    return userRepository.save(userModel);
                }).orElseThrow(() -> new UserNotFoundException(id));
    }

    @DeleteMapping("/delete/{id}")
    public String deleteUser(@PathVariable Long id){
        return userRepository.findById(id).
                map(user -> {
                    userRepository.delete(user);
                    return "user Deleted"
                }).orElseThrow(() -> new UserNotFoundException(id));
    }

}
