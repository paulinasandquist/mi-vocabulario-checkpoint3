<script setup>
defineProps(['lektion', 'sprak']);
</script>
<template>
  <article class="panel lektionskort">
    <h3>{{ lektion.ordning }}. {{ lektion.titel }}</h3>
    <p>{{ lektion.kategori }}</p>
    <div class="glosa" v-for="glosa in lektion.glosor" :key="glosa.id">
      <strong>{{ glosa[sprak.till] }} – {{ glosa[sprak.fran] }}</strong>
      <small>{{ glosa.ordklass }}</small>
      <p>{{ glosa.exempel[sprak.till] }}<br>{{ glosa.exempel[sprak.fran] }}</p>
    </div>
    <div class="ovning">
      <h4>Övning – {{ lektion.ovning.typ === 'flerval' ? 'Flerval' : 'Översättning' }}</h4>
      <p>{{ lektion.ovning.fraga }}</p>
      <template v-if="lektion.ovning.typ === 'flerval'">
        <div class="svarsalternativ"><label v-for="(alternativ, index) in lektion.ovning.alternativ" :key="index"><input type="radio" :name="'svar-' + lektion.id"> {{ alternativ }}</label></div>
        <details><summary>Visa facit</summary><<p>{{ lektion.ovning.alternativ[lektion.ovning.rattSvar] }}</p></details>
      </template>
      <template v-else><input class="oversattningsfalt" aria-label="Din översättning" placeholder="Skriv din översättning"><details><summary>Visa facit</summary><p>{{ lektion.ovning.rattSvar }}</p></details></template>
      <button class="knapp knapp-primar" disabled>Kontrollera svar</button>
    </div>
    <details>
  <summary>Lektionsinformation</summary>
  <p>Lektionsnummer: {{ lektion.id }}</p>
  <p>Startstatus: {{ lektion.tillganglig ? 'Tillgänglig' : 'Låst' }}</p>
  <p v-for="glosa in lektion.glosor" :key="glosa.id">
    {{ glosa[sprak.till] }} – ID {{ glosa.id }}
  </p>
</details>
  </article>
</template>
