<template>
  <div class="products-page">
    <section class="page-header">
      <div class="container">
        <h1>产品中心</h1>
        <p>为您提供优质的产品和服务</p>
      </div>
    </section>

    <section class="products-content">
      <div class="container">
        <div class="products-grid">
          <el-card
            v-for="product in products"
            :key="product.id"
            class="product-card"
            shadow="hover"
          >
            <img :src="product.image" :alt="product.name" />
            <div class="product-info">
              <h3>{{ product.name }}</h3>
              <p>{{ product.description }}</p>
              <div class="product-footer">
                <span class="price">{{ product.price }}</span>
                <el-button type="primary" size="small">查看详情</el-button>
              </div>
            </div>
          </el-card>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { getHomeData } from "@/api";

const products = ref<any[]>([]);

onMounted(async () => {
  const res = await getHomeData();
  products.value = res.data.products;
});
</script>

<style lang="scss" scoped>
.products-page {
  background: $bg-color-page;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 80px 20px;
}

.page-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  padding: 80px 0;
  text-align: center;

  h1 {
    font-size: 36px;
    font-weight: 700;
    margin-bottom: 12px;
  }

  p {
    font-size: 16px;
    opacity: 0.9;
  }
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;

  @media (max-width: $breakpoint-md) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: $breakpoint-sm) {
    grid-template-columns: 1fr;
  }
}

.product-card {
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-4px);
  }

  img {
    width: 100%;
    height: 220px;
    object-fit: cover;
  }

  .product-info {
    padding: 16px;

    h3 {
      font-size: 18px;
      margin-bottom: 8px;
      color: $text-primary;
    }

    p {
      color: $text-secondary;
      font-size: 14px;
      margin-bottom: 16px;
      line-height: 1.5;
    }

    .product-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;

      .price {
        color: $danger-color;
        font-size: 18px;
        font-weight: 600;
      }
    }
  }
}
</style>
