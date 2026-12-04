package com.nexus_ai_gateway.backend.domain;

import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.MappedSuperclass;
import lombok.Getter;
import org.hibernate.proxy.HibernateProxy;

import java.util.UUID;

@Getter
@MappedSuperclass
public abstract class BaseEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id = null;

    private Class<?> getEffectiveClass(final Object object) {
        if (object instanceof HibernateProxy)
            return ((HibernateProxy) object).getHibernateLazyInitializer().getPersistentClass();
        return object.getClass();
    }

    @Override
    final public boolean equals(final Object object) {
        if (object == this) return true;
        if (object == null) return false;
        if (getEffectiveClass(object) != getEffectiveClass(this)) return false;
        if (((BaseEntity) object).getId() == null || this.getId() == null) return false;
        return ((BaseEntity) object).getId().equals(this.getId());
    }

    @Override
    final public int hashCode() {
        return getEffectiveClass(this).hashCode();
    }

    @Override
    public String toString() {
        return getEffectiveClass(this).getSimpleName() + "(id=" + getId() + ")";
    }
}
