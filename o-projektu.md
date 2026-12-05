---
layout: default
title: O projektu
permalink: /o-projektu/
---
<article class="kapitola text-pojmy" markdown="1">

# O projektu

**Hvězdná kronika** převypráví česky dějiny vesmíru hry Star Citizen. Nejde o oficiální stránky – je to fanouškovský projekt.

Deset hlavních kapitol si můžeš **poslechnout** v [archivu]({{ '/archiv/' | relative_url }}), kde je provází Archivář s hudbou a hlasem. Nové příběhy přibývají postupně jako psané kapitoly na stránce [Příběhy]({{ '/pribehy/' | relative_url }}) – ty si můžeš přečíst i poslechnout.

## Jak kapitoly vznikají

1. **Rešerše** – fakta se dohledávají v oficiálních pramenech Roberts Space Industries: Galactapedie, Comm-Linky a Star Map.
2. **Vyprávění** – z nalezených faktů vznikne kapitola. Vypravěč smí přidat atmosféru, ale žádná nová jména, data ani události.
3. **Ověření** – kapitola se znovu porovná s prameny. U samostatných kapitol je uvedeno, zda prošly ověřením.
4. **Schválení** – nic se nezveřejní bez lidské kontroly.

Když se prameny rozcházejí, kronika to přizná a uvede obě verze.

## Letopočty

Roky v kapitolách jsou herní letopočty (například 2884). Comm-Linky RSI mají i skutečné datum vydání – to se jako rok události nikdy nepoužívá.

## Podpořit Kroniku {#podpora}

Kronika je a zůstane **celá zdarma** – nic se tu neschovává za platbu. Každý příběh ale něco stojí: doménu, namlouvání hlasem i nástroje, se kterými kronika vzniká. Když tě kronika baví, můžeš přispět na kafe – pomůžeš, ať přibývají další příběhy:

<p class="podpora-tlacitka"><a class="tlacitko plne" href="{{ site.socialni_site.kofi }}" target="_blank" rel="noopener">{% include ikona-kafe.html %} Podpořit na Ko-fi</a> <a class="tlacitko" href="{{ site.socialni_site.youtube }}?sub_confirmation=1" target="_blank" rel="noopener">Odebírat YouTube kanál</a></p>

<div class="kofi-panel" id="kofi-panel">
  <p>Přispět jde i přímo tady, bez odchodu z kroniky. Platební panel Ko-fi se načte až po kliknutí (do té doby k Ko-fi nic neodchází).</p>
  <button type="button" class="tlacitko" id="kofi-nacist">Zobrazit platební panel Ko-fi</button>
</div>
<script>
(function () {
  var b = document.getElementById('kofi-nacist'); if (!b) return;
  b.addEventListener('click', function () {
    var f = document.createElement('iframe');
    f.src = '{{ site.socialni_site.kofi }}/?hidefeed=true&widget=true&embed=true';
    f.title = 'Podpořit Hvězdnou kroniku na Ko-fi'; f.height = '712'; f.loading = 'lazy';
    f.className = 'kofi-ramec';
    var p = document.getElementById('kofi-panel'); p.innerHTML = ''; p.appendChild(f);
  });
})();
</script>

Stejně cenné je, když kronika poputuje dál – sdílej příběh, který tě bavil, nebo odebírej kanál na YouTube. Díky!

## Upozornění

Hvězdná kronika není spojena s Cloud Imperium Games ani jimi schválena. Star Citizen®, Squadron 42®, Roberts Space Industries® a RSI® jsou ochranné známky Cloud Imperium Rights LLC.

</article>
