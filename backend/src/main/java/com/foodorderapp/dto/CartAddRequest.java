package com.foodorderapp.dto;

import lombok.Data;

@Data
public class CartAddRequest {
    private Long foodItemId;
    private Integer quantity;
}
