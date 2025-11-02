package com.reliefline.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HomeController {

    @GetMapping("/")
    public String home() {
        return "Welcome to ReliefLine Emergency Response System! <br><br>" +
               "Available endpoints:<br>" +
               "- GET /api/users - Get all users<br>" +
               "- POST /api/users - Create a new user<br>" +
               "- GET /api/users/{id} - Get user by ID<br>" +
               "- PUT /api/users/{id} - Update a user<br>" +
               "- DELETE /api/users/{id} - Delete a user<br><br>" +
               "- GET /api/incidents - Get all incidents<br>" +
               "- POST /api/incidents - Create a new incident<br>" +
               "- GET /api/incidents/{id} - Get incident by ID<br>" +
               "- PUT /api/incidents/{id} - Update an incident<br>" +
               "- DELETE /api/incidents/{id} - Delete an incident";
    }
}