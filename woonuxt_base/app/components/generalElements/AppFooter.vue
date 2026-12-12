<script setup lang="ts">
import type { ProductCategory } from '#types/gql';
import { YearPicker } from 'reka-ui/namespaced';

const { wishlistLink } = useAuth();
const appConfig = useAppConfig();
const img = useImage();
const runtimeConfig = useRuntimeConfig();
const colorMode = useColorMode();
// Footer is forest green in both color modes, so always use the light-on-dark logo
const logoUrl = computed(() => {
  const source = appConfig.darkLogoUrl || appConfig.logoUrl;
  return `${runtimeConfig.app.baseURL}${source}`.replace(/\/+/g, '/');
});
const faviconUrl = '/liliesofthefield.webp';

const { data } = await useAsyncGql('getProductCategories');
const productCategories = ((data.value?.productCategories?.nodes as ProductCategory[]) || []).filter(
  (category) => category.slug?.toLowerCase() !== 'uncategorized',
);
</script>

<template>
  <footer class="bg-forest-900 text-white order-last">
    <div class="container flex flex-wrap lg:flex-nowrap justify-between gap-2 mt-12 mb-24 md:gap-3">
      <div class="mr-auto px-4">
        <div class="max-w-[400px] mx-auto">
          <NuxtLink id="footer-logo" to="/" class="flex h-full w-full items-center justify-center p-2">
            <img v-if="logoUrl" :src="logoUrl" alt="Logo" class="" />
            <div v-else class="flex items-center gap-2 text-lg font-bold">
              <img :src="faviconUrl" alt="Logo" />
            </div>
          </NuxtLink>
        </div>
        <div class="text-center"><WebsiteShortDescription /></div>
        <div class="flex gap-2 justify-center my-8 mx-auto text-center">
          <ClientOnly>
            <ColorModeSwitcher />
          </ClientOnly>
        </div>
      </div>
      <div class="w-[45%] lg:w-auto mb-10 px-4">
        <div class="mb-1 font-semibold text-white">{{ $t('general.information') }}</div>
        <div class="text-sm text-white">
          <ClientOnly>
            <NuxtLink to="/about" class="py-1.5 block">{{ $t('general.about') }}</NuxtLink>
            <template #fallback>
              <a href="/about" class="py-1.5 block">{{ $t('general.about') }}</a>
            </template>
          </ClientOnly>
          <ClientOnly>
            <NuxtLink to="/faq" class="py-1.5 block">FAQ's</NuxtLink>
            <template #fallback>
              <a href="/faq" class="py-1.5 block">FAQ's</a>
            </template>
          </ClientOnly>
        </div>
      </div>
      <div class="w-[45%] lg:w-auto mb-10 px-4">
        <div class="mb-1 font-semibold text-white">{{ $t('general.products') }}</div>
        <div class="text-sm text-white">
          <ClientOnly>
            <NuxtLink
              v-for="category in productCategories"
              :key="category.slug || ''"
              :to="`/product-category/${decodeURIComponent(category.slug || '')}`"
              class="py-1.5 block capitalize"
              >{{ category.name }}</NuxtLink
            >
            <template #fallback>
              <a
                v-for="category in productCategories"
                :key="category.slug || ''"
                :href="`/product-category/${decodeURIComponent(category.slug || '')}`"
                class="py-1.5 block capitalize"
                >{{ category.name }}</a
              >
            </template>
          </ClientOnly>
          <NuxtLink to="/templates" class="py-1.5 block">Calligraphy Template<br />Generator</NuxtLink>
        </div>
      </div>
      <div class="w-[45%] lg:w-auto px-4">
        <div class="mb-1 font-semibold text-white">{{ $t('general.customerService') }}</div>
        <div class="text-sm text-white">
          <ClientOnly>
            <NuxtLink to="/contact" class="py-1.5 block">{{ $t('general.contactUs') }}</NuxtLink>
            <template #fallback>
              <a href="/contact" class="py-1.5 block">{{ $t('general.contactUs') }}</a>
            </template>
          </ClientOnly>
          <a href="/scroll-care" class="py-1.5 block">Scroll Care</a>
          <a href="/shipping-returns" class="py-1.5 block">{{ $t('general.shippingReturns') }}</a>
          <a href="/privacy-policy" class="py-1.5 block">{{ $t('general.privacyPolicy') }}</a>
          <a href="/terms-conditions" class="py-1.5 block">{{ $t('general.termsConditions') }}</a>
        </div>
      </div>
      <div class="w-[45%] lg:w-auto px-4">
        <div class="mb-1 font-semibold text-white">{{ $t('account.myAccount') }}</div>
        <div class="text-sm text-white">
          <ClientOnly>
            <NuxtLink to="/my-account/" class="py-1.5 block">{{ $t('account.myAccount') }}</NuxtLink>
            <template #fallback>
              <a href="/my-account/" class="py-1.5 block">{{ $t('account.myAccount') }}</a>
            </template>
          </ClientOnly>
          <ClientOnly>
            <NuxtLink to="/my-account/?tab=orders" class="py-1.5 block">{{ $t('shop.orderHistory') }}</NuxtLink>
            <template #fallback>
              <a href="/my-account/?tab=orders" class="py-1.5 block">{{ $t('shop.orderHistory') }}</a>
            </template>
          </ClientOnly>
          <ClientOnly>
            <NuxtLink :to="wishlistLink" class="py-1.5 block">{{ $t('shop.wishlist') }}</NuxtLink>
            <template #fallback>
              <a href="/wishlist" class="py-1.5 block">{{ $t('shop.wishlist') }}</a>
            </template>
          </ClientOnly>
          <a href="/" class="py-1.5 block">{{ $t('general.newsletter') }}</a>
        </div>
      </div>
    </div>
    <div class="bg-gold-950 text-center p-4 text-white uppercase text-xs">
      10% of all proceeds donated to <a href="https://www.atlasfree.org/" class="text-white! font-semibold">Atlas Free</a>
    </div>
    <!-- plug ;) -->
    <section class="bg-forest-950 py-2">
      <div class="container border-forest-700 flex items-center justify-center mb-8">
        <div class="copywrite">
          <p class="py-4 text-xs text-center text-white">
            Lilies of the Field is a DBA of <a href="https://prizmstudio.com" title="Prizm Studio">Prizm Studio, LLC.</a> &copy;
            {{ new Date().getFullYear() }} | Website Design & Development by
            <a href="https://prizmstudio.com" title="Prizm Studio">Prizm Studio</a>
          </p>
          <p class="pb-4 text-[11px] text-center text-forest-300">
            Scripture quotations are from the ESV® Bible (The Holy Bible, English Standard Version®), © 2001 by Crossway, a
            publishing ministry of Good News Publishers. Used by permission. All rights reserved.
          </p>
        </div>
        <SocialIcons class="ml-auto" />
      </div>
    </section>
  </footer>
</template>

<style scoped></style>
