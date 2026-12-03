
URL="${1:-http://localhost:8085}"
RESULTAT="smoke-result.txt"
PAGES="/ /catalogue /ajouter /statistiques"
ECHECS=0

echo "===== SMOKE TEST : $URL =====" | tee "$RESULTAT"

# 1) Attendre que le conteneur soit prêt (10 essais maximum)
for essai in 1 2 3 4 5 6 7 8 9 10; do
  code=$(curl -s -o /dev/null -w "%{http_code}" "$URL/")
  if [ "$code" = "200" ]; then
    echo "Application prête (essai $essai)" | tee -a "$RESULTAT"
    break
  fi
  echo "En attente de l'application... (essai $essai)"
  sleep 2
done

# 2) Tester chaque page
for page in $PAGES; do
  code=$(curl -s -o /dev/null -w "%{http_code}" "$URL$page")
  if [ "$code" = "200" ]; then
    echo "PASSED  $page  (HTTP $code)" | tee -a "$RESULTAT"
  else
    echo "FAILED  $page  (HTTP $code)" | tee -a "$RESULTAT"
    ECHECS=$((ECHECS + 1))
  fi
done

# 3) Résultat final
if [ "$ECHECS" -eq 0 ]; then
  echo "RESULTAT FINAL : PASSED" | tee -a "$RESULTAT"
  exit 0
else
  echo "RESULTAT FINAL : FAILED ($ECHECS page(s) en erreur)" | tee -a "$RESULTAT"
  exit 1
fi