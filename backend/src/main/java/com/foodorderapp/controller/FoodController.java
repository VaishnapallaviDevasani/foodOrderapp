package com.foodorderapp.controller;

import com.foodorderapp.entity.FoodItem;
import com.foodorderapp.service.FoodService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class FoodController {

    private final FoodService foodService;

    // Public endpoints
    @GetMapping("/foods")
    public ResponseEntity<List<FoodItem>> getAllFoods() {
        return ResponseEntity.ok(foodService.getAllFoodItems());
    }

    @GetMapping("/foods/{id}")
    public ResponseEntity<FoodItem> getFoodById(@PathVariable Long id) {
        return ResponseEntity.ok(foodService.getFoodItemById(id));
    }

    // Admin endpoints
    @PostMapping("/admin/foods")
    public ResponseEntity<FoodItem> createFood(@RequestBody FoodItem foodItem) {
        return ResponseEntity.ok(foodService.createFoodItem(foodItem));
    }

    @PutMapping("/admin/foods/{id}")
    public ResponseEntity<FoodItem> updateFood(@PathVariable Long id, @RequestBody FoodItem foodItem) {
        return ResponseEntity.ok(foodService.updateFoodItem(id, foodItem));
    }

    @DeleteMapping("/admin/foods/{id}")
    public ResponseEntity<Void> deleteFood(@PathVariable Long id) {
        foodService.deleteFoodItem(id);
        return ResponseEntity.ok().build();
    }
}
