package com.example.demo.controller;

import com.example.demo.model.Event;
import com.example.demo.service.EventService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

import org.springframework.data.domain.Page;

@RestController
@RequestMapping("/events")
@CrossOrigin(origins = "http://localhost:3000")
public class EventController {

    private final EventService eventService;

    public EventController(EventService eventService) {
        this.eventService = eventService;
    }

    @PostMapping
    public Event createEvent(@RequestBody Event event) {
        return eventService.createEvent(event);
    }

    @GetMapping
    public List<Event> getAllEvents() {
        return eventService.getAllEvents();
    }

    @PutMapping("/{id}")
    public Event updateEvent(@PathVariable Long id,
                             @RequestBody Event event) {
        return eventService.updateEvent(id, event);
    }

    @DeleteMapping("/{id}")
    public String deleteEvent(@PathVariable Long id) {
        eventService.deleteEvent(id);
        return "Event deleted successfully";
    }

    @GetMapping("/sort")
    public List<Event> getSortedEvents(@RequestParam String field) {
        return eventService.getSortedEvents(field);
    }

    @GetMapping("/page")
    public Page<Event> getEventsByPage(@RequestParam int page,
                                       @RequestParam int size) {
        return eventService.getEventsByPage(page, size);
    }
}
