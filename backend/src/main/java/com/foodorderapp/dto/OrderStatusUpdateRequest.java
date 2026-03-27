package com.foodorderapp.dto;

import com.foodorderapp.entity.OrderStatus;
import lombok.Data;

@Data
public class OrderStatusUpdateRequest {
    private OrderStatus status;
}
