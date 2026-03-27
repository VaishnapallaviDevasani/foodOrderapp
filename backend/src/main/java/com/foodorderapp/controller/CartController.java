package com.foodorderapp.controller;

import com.foodorderapp.dto.CartAddRequest;
import com.foodorderapp.dto.CartUpdateRequest;
import com.foodorderapp.entity.Cart;
import com.foodorderapp.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;

    @GetMapping
    public ResponseEntity<Cart> getCart(Authentication authentication) {
        return ResponseEntity.ok(cartService.getCartByEmail(authentication.getName()));
    }

    @PostMapping("/add")
    public ResponseEntity<Cart> addToCart(Authentication authentication, @RequestBody CartAddRequest request) {
        return ResponseEntity.ok(cartService.addItemToCart(authentication.getName(), request.getFoodItemId(), request.getQuantity()));
    }

    @PutMapping("/update")
    public ResponseEntity<Cart> updateCartItem(Authentication authentication, @RequestBody CartUpdateRequest request) {
        return ResponseEntity.ok(cartService.updateItemQuantity(authentication.getName(), request.getCartItemId(), request.getQuantity()));
    }

    @DeleteMapping("/remove/{cartItemId}")
    public ResponseEntity<Cart> removeFromCart(Authentication authentication, @PathVariable Long cartItemId) {
        return ResponseEntity.ok(cartService.removeCartItem(authentication.getName(), cartItemId));
    }
}
