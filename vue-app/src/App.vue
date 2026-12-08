<script setup>
import { ref, onMounted } from 'vue';
import Lektion from './components/Lektion.vue';
const data = ref(null);
const fel = ref('');
onMounted(async () => {
  try {
    const svar = await fetch('./SANDQUIST_checkpoint2.json');
    if (!svar.ok) throw new Error('Kunde inte hämta filen');
    data.value = await svar.json();
  } catch (error) { fel.value = error.message; }
});
</script>
<template>
  <main class="app">
    <p v-if="fel">{{ fel }}</p>
    <p v-else-if="!data">Hämtar lektioner...</p>
    <template v-else>
      <header class="sidhuvud">
      <div class="toppmeny">
        <span class="logotyp">MiVo<span aria-hidden="true">✳</span></span>
        <span class="toppetikett">DIN SPANSKA STUDIO</span>
        <span class="utgava">01 / 01</span>
      </div>

      <div class="hero">
        <div class="herotext">
          <p class="overrubrik">LÄR DIG SPANSKA, ETT ORD I TAGET</p>
          <h1>{{ data.app.split(" ")[0] }}<br><em>{{ data.app.split(" ").slice(1).join(" ") }}</em></h1>
          <p class="introduktion">Lär dig spanska på ett enkelt sätt. <span>{{ data.sprak.fran }} → {{ data.sprak.till }}</span></p>
          <a class="hopplank" href="#formular-rubrik">
            Börja samla ord!
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div class="heroillustration" aria-hidden="true">
          <span class="illustrationstext">¡HOLA!</span>
        </div>
      </div>
    </header>
      <div class="innehall">

      <!-- Formulär för att lägga till och redigera glosor -->
      <section class="panel formularkort" aria-labelledby="formular-rubrik">
        <div class="sektionshuvud">
          <span class="sektionsnummer">01 / SKAPA</span>
          <span class="dekoration" aria-hidden="true">✳</span>
        </div>

        <h2 id="formular-rubrik">Ett nytt <em>ord?</em></h2>
        <p class="sektionstext">Skriv in ett spanskt ord och vad det betyder på svenska.</p>

        <form id="glosformular">
          <div class="faltgrupp">
            <div class="falt">
              <label for="spanska">Spanska</label>
              <input
                id="spanska"
                name="spanska"
                type="text"
                placeholder="t.ex. mariposa"
                maxlength="80"
                autocomplete="off"
                required>
            </div>

            <div class="falt">
              <label for="svenska">Svenska</label>
              <input
                id="svenska"
                name="svenska"
                type="text"
                placeholder="t.ex. fjäril"
                maxlength="80"
                autocomplete="off"
                required>
            </div>
          </div>

          <div class="formularknappar">
            <button class="knapp knapp-primar" id="spara-knapp" type="button" disabled>
              Lägg till glosa
              <span aria-hidden="true">＋</span>
            </button>

            <button class="knapp knapp-sekundar dold" id="avbryt-knapp" type="button">
              Avbryt redigering
            </button>
          </div>
        </form>
      </section>

      <!-- Lista med sparade glosor och sökfunktion -->
      <section class="panel glossektion" aria-labelledby="lista-rubrik">
        <div class="sektionshuvud">
          <span class="sektionsnummer">02 / DIN SAMLING</span>
        </div>

        <div class="listtitel">
          <h2 id="lista-rubrik">Mina <em>glosor</em></h2>
          <span id="antal" class="antal">0</span>
        </div>

        <div class="sokruta">
          <label class="visuellt-dold" for="sok">Sök bland glosor</label>
          <span aria-hidden="true">⌕</span>
          <input
            id="sok" disabled
            type="search"
            placeholder="Sök bland dina ord"
            autocomplete="off">
        </div>

        <div class="tabellhuvud" aria-hidden="true">
          <span>SPANSKA</span>
          <span>SVENSKA</span>
          <span>ÄNDRA</span>
        </div>

        <ul id="gloslista" class="gloslista" aria-live="polite"></ul>
        <p id="tom-lista" class="tom-lista">Du har inga egna glosor ännu.</p>
      </section>
    </div>
      <div id="lektioner"><div class="sektionshuvud"><span class="sektionsnummer">03 / LÄR DIG SPANSKA</span></div><h2>Dina <em>lektioner.</em></h2><p class="sektionstext">Utforska glosor och övningar från A1 till A2.</p>
      <section class="niva" v-for="niva in data.nivaer" :key="niva.kod">
        <h2>{{ niva.kod }} – {{ niva.namn }}</h2>
        <div class="lektionsgrid">
        <Lektion v-for="lektion in niva.lektioner" :key="lektion.id" :lektion="lektion" :sprak="data.sprak" />
        </div>
      </section>
      </div>
      <footer><span>MI VOCABULARIO © 2026</span><span>POCO A POCO</span></footer>
    </template>
  </main>
</template>
