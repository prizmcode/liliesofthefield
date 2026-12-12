<script setup lang="ts">
useSeoMeta({
 title: "Scroll Care",
 description:
  "How to display, clean, and store your hand-mounted Lilies of the Field scroll so it stays beautiful for generations.",
});
</script>

<template>
 <div class="container my-6 md:my-12">
  <article class="policy mx-auto max-w-2xl">
   <h1>Scroll Care</h1>

   <blockquote class="verse">
    <p>Consider the lilies of the field, how they grow…</p>
    <cite>Matthew 6:28 (ESV)</cite>
   </blockquote>

   <p>
    Thank you for bringing this scroll into your home. Mounted by hand in the
    traditional East Asian manner, it layers rice and mulberry paper with
    natural wheat starch paste and is finished with a hand-burnished beeswax
    coat. Made entirely of natural materials, it is living art that responds
    to its surroundings. A little care keeps it beautiful for generations.
   </p>

   <h2>Displaying the Word</h2>
   <ul>
    <li>
     <strong>Hang it centered.</strong> Keep the cord's peak centered so the
     weighted bottom rod smooths the paper evenly over time.
    </li>
    <li>
     <strong>Choose a quiet place.</strong> Away from busy walkways, play
     areas, pets and curious hands.
    </li>
    <li>
     <strong>Avoid heat and damp.</strong> Keep clear of vents, air
     conditioners and bathrooms; quick humidity changes can warp natural
     fibers.
    </li>
   </ul>

   <h2>Cleaning &amp; Preservation</h2>
   <ul>
    <li>
     <strong>Dust gently.</strong> Use a dry microfiber cloth or feather
     duster with downward strokes. Never use water, damp cloths or sprays.
    </li>
    <li>
     <strong>Blot, never wipe.</strong> If a drop of water lands on the
     scroll, press a dry paper towel over it to lift the moisture without
     smearing the ink.
    </li>
   </ul>

   <h2>Storage</h2>
   <ul>
    <li>
     <strong>Roll from the bottom up.</strong> Wrap the paper evenly around
     the wooden rod, not too tightly, to avoid creases.
    </li>
    <li>
     <strong>Secure with the cord.</strong> Wind the extra cord gently around
     the rolled scroll to hold it for storage.
    </li>
   </ul>

   <div class="download">
    <p>
     Misplaced the care card that came with your scroll? Download a printable
     copy.
    </p>
    <Button
     href="/downloads/scroll-care-card.pdf"
     download
     icon="ion:download-outline"
    >
     Download Care Card (PDF)
    </Button>
   </div>

   <p class="closing">Crafted with prayerful intent</p>
  </article>
 </div>
</template>

<style scoped>
@reference "#tailwind";

.policy {
 @apply leading-relaxed text-gray-700 dark:text-forest-200;
}
.policy h1 {
 @apply text-4xl md:text-5xl text-gray-900 dark:text-white pb-2;
}
.policy h2 {
 @apply text-2xl md:text-3xl text-gray-900 dark:text-white pt-8 pb-2;
}
.policy p {
 @apply py-2;
}
.policy ul {
 @apply list-disc pl-6 py-2 space-y-1;
}
.policy strong {
 @apply text-gray-900 dark:text-white;
}
.verse {
 @apply my-4 text-center;
}
.verse p {
 @apply font-display italic text-xl md:text-2xl text-[#8b2a1a] dark:text-gold-300 py-0;
}
.verse cite {
 @apply block mt-1 not-italic text-xs uppercase tracking-[0.22em] text-gray-500 dark:text-forest-400;
}
.download {
 @apply mt-10 p-6 rounded-lg bg-linen dark:bg-forest-800 text-center;
}
.download p {
 @apply pt-0 pb-4;
}
.closing {
 @apply mt-8 text-center text-xs uppercase tracking-[0.22em] text-gray-500 dark:text-forest-400;
}
</style>
