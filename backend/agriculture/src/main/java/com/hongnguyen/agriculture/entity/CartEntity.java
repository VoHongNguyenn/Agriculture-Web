package com.hongnguyen.agriculture.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Entity
@Table(name = "cart")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class CartEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Long id;

    @Column(name = "total_quantity")
    private int totalQuantity;

    @OneToMany(mappedBy = "cart", fetch = FetchType.LAZY,
            cascade = {CascadeType.PERSIST, CascadeType.MERGE, CascadeType.DETACH, CascadeType.REFRESH})
    private List<CartItemEntity> cartItemEntityList;

    //    @OneToOne(mappedBy = "cart", fetch = FetchType.LAZY)
    @OneToOne(fetch = FetchType.LAZY,
            cascade = {CascadeType.PERSIST, CascadeType.MERGE, CascadeType.DETACH, CascadeType.REFRESH})
    @JoinColumn(name = "account_id")
    private AccountEntity account;

    public CartEntity(int totalQuantity, List<CartItemEntity> cartItemEntityList, AccountEntity account) {
        this.totalQuantity = totalQuantity;
        this.cartItemEntityList = cartItemEntityList;
        this.account = account;
    }
}
