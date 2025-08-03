package com.hongnguyen.agriculture.entity;

import com.hongnguyen.agriculture.enums.AccountRole;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "account")
@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class AccountEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Long id;

    @Column(name = "name")
    private String name;

    @Column(name = "email")
    private String email;

    @Column(name = "user_name")
    private String userName;

    @Column(name = "password")
    private String password;

    @Column(name = "phone_number")
    private String phoneNumber;

    @Column(name = "avatar")
    private String avatar;

    @Enumerated(EnumType.STRING)
    @Column(name = "role")
    private AccountRole role;

    @Column(name = "create_at")
    @CreationTimestamp
    private LocalDateTime createAt;

    @Column(name = "update_at")
    @UpdateTimestamp // Tự động gán giá trị ngày giờ khi cập nhật
    private LocalDateTime updateAt;

    @Column(name = "status_account")
    private Boolean statusAccount;

    @OneToOne(fetch = FetchType.LAZY, cascade = CascadeType.ALL)
    @JoinColumn(name = "address_id") // có thể dùng "address_id" hoặc để mặc định
    private AddressEntity address;

    @OneToMany(mappedBy = "customer", fetch = FetchType.LAZY,
            cascade = {CascadeType.PERSIST, CascadeType.MERGE, CascadeType.DETACH, CascadeType.REFRESH})
    private List<OrderBillEntity> customerOrders;

    @OneToMany(mappedBy = "staff", fetch = FetchType.LAZY,
            cascade = {CascadeType.PERSIST, CascadeType.MERGE, CascadeType.DETACH, CascadeType.REFRESH})
    private List<OrderBillEntity> handledOrders;

    @OneToOne(mappedBy = "account", fetch = FetchType.LAZY)
//    @JoinColumn(name = "cart_id")
    private CartEntity cart;

    @OneToMany(mappedBy = "accountInCharge", fetch = FetchType.LAZY,
            cascade = {CascadeType.PERSIST, CascadeType.MERGE, CascadeType.DETACH, CascadeType.REFRESH})
    private List<ImportBillEntity> importBill;

    public String getUserNameForDisplay() {
        return this.userName;
    }

}
