package com.silayliam.portal.property;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "properties")
public class Property {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String slug;
    private String title;
    private String city;
    private String description;
    private Long priceXaf;
    private Integer rooms;
    private String propertyType;
    private String extra;
    private String tag;
    private String imageUrl;

    protected Property() {
    }

    public Property(String slug, String title, String city, String description, Long priceXaf,
                    Integer rooms, String propertyType, String extra, String tag, String imageUrl) {
        this.slug = slug;
        this.title = title;
        this.city = city;
        this.description = description;
        this.priceXaf = priceXaf;
        this.rooms = rooms;
        this.propertyType = propertyType;
        this.extra = extra;
        this.tag = tag;
        this.imageUrl = imageUrl;
    }

    public Long getId() { return id; }
    public String getSlug() { return slug; }
    public String getTitle() { return title; }
    public String getCity() { return city; }
    public String getDescription() { return description; }
    public Long getPriceXaf() { return priceXaf; }
    public Integer getRooms() { return rooms; }
    public String getPropertyType() { return propertyType; }
    public String getExtra() { return extra; }
    public String getTag() { return tag; }
    public String getImageUrl() { return imageUrl; }
    public void setSlug(String slug) { this.slug = slug; }
    public void setTitle(String title) { this.title = title; }
    public void setCity(String city) { this.city = city; }
    public void setDescription(String description) { this.description = description; }
    public void setPriceXaf(Long priceXaf) { this.priceXaf = priceXaf; }
    public void setRooms(Integer rooms) { this.rooms = rooms; }
    public void setPropertyType(String propertyType) { this.propertyType = propertyType; }
    public void setExtra(String extra) { this.extra = extra; }
    public void setTag(String tag) { this.tag = tag; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
}
