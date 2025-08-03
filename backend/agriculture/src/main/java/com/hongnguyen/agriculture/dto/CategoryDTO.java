package com.hongnguyen.agriculture.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class CategoryDTO {
    private Integer id;
    private String categoryName;
    private LocalDateTime createAt;
    private LocalDateTime updateAt;
}
