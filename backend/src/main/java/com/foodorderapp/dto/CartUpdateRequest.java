package com.foodorderapp.dto;

import lombok.Data;

@Data
public class CartUpdateRequest {
    private Long cartItemId;
    private Integer quantity;
}
