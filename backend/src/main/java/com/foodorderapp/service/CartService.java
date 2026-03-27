package com.foodorderapp.service;

import com.foodorderapp.entity.Cart;
import com.foodorderapp.entity.CartItem;
import com.foodorderapp.entity.FoodItem;
import com.foodorderapp.entity.User;
import com.foodorderapp.repository.CartItemRepository;
import com.foodorderapp.repository.CartRepository;
import com.foodorderapp.repository.FoodItemRepository;
import com.foodorderapp.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class CartService {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final FoodItemRepository foodItemRepository;
    private final UserRepository userRepository;

    @Transactional
    public Cart getCartByEmail(String email) {
        User user = userRepository.findByEmail(email).orElseThrow();
        return cartRepository.findByUserId(user.getId())
                .orElseGet(() -> {
                    Cart cart = new Cart();
                    cart.setUser(user);
                    return cartRepository.save(cart);
                });
    }

    @Transactional
    public Cart addItemToCart(String email, Long foodItemId, Integer quantity) {
        Cart cart = getCartByEmail(email);
        FoodItem foodItem = foodItemRepository.findById(foodItemId).orElseThrow();

        Optional<CartItem> existingItem = cart.getItems().stream()
                .filter(item -> item.getFoodItem().getId().equals(foodItemId))
                .findFirst();

        if (existingItem.isPresent()) {
            CartItem cartItem = existingItem.get();
            cartItem.setQuantity(cartItem.getQuantity() + quantity);
        } else {
            CartItem newItem = new CartItem();
            newItem.setCart(cart);
            newItem.setFoodItem(foodItem);
            newItem.setQuantity(quantity);
            cart.getItems().add(newItem);
        }

        return cartRepository.save(cart);
    }

    @Transactional
    public Cart updateItemQuantity(String email, Long cartItemId, Integer quantity) {
        Cart cart = getCartByEmail(email);
        CartItem cartItem = cartItemRepository.findById(cartItemId).orElseThrow();

        if (!cartItem.getCart().getId().equals(cart.getId())) {
            throw new RuntimeException("Unauthorized");
        }

        cartItem.setQuantity(quantity);
        cartItemRepository.save(cartItem);

        return cart;
    }

    @Transactional
    public Cart removeCartItem(String email, Long cartItemId) {
        Cart cart = getCartByEmail(email);
        CartItem cartItem = cartItemRepository.findById(cartItemId).orElseThrow();

        if (!cartItem.getCart().getId().equals(cart.getId())) {
            throw new RuntimeException("Unauthorized");
        }

        cart.getItems().remove(cartItem);
        cartItemRepository.delete(cartItem);

        return cartRepository.save(cart);
    }
}
