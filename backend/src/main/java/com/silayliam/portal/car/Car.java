package com.silayliam.portal.car;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "cars")
public class Car {

    public void setSlug(String slug) { this.slug = slug; }
    public void setTitle(String title) { this.title = title; }
    public void setCity(String city) { this.city = city; }
    public void setDescription(String description) { this.description = description; }
    public void setPriceXaf(Long priceXaf) { this.priceXaf = priceXaf; }
    public void setYear(Integer year) { this.year = year; }
    public void setMileageKm(Integer mileageKm) { this.mileageKm = mileageKm; }
    public void setTag(String tag) { this.tag = tag; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String slug;
    private String title;
    private String city;
    private String description;
    private Long priceXaf;
    private Integer year;
    private Integer mileageKm;
    private String tag;
    private String imageUrl;

    protected Car() {
    }

    public Car(String slug, String title, String city, String description, Long priceXaf, Integer year,
               Integer mileageKm, String tag, String imageUrl) {
        this.slug = slug;
        this.title = title;
        this.city = city;
        this.description = description;
        this.priceXaf = priceXaf;
        this.year = year;
        this.mileageKm = mileageKm;
        this.tag = tag;
        this.imageUrl = imageUrl;
    }

    public Long getId() { return id; }
    public String getSlug() { return slug; }
    public String getTitle() { return title; }
    public String getCity() { return city; }
    public String getDescription() { return description; }
    public Long getPriceXaf() { return priceXaf; }
    public Integer getYear() { return year; }
    public Integer getMileageKm() { return mileageKm; }
    public String getTag() { return tag; }
    public String getImageUrl() { return imageUrl; }
}
