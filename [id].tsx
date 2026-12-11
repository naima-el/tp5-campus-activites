import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { activites } from '../../data/activites';

export default function DetailActivite() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const activite = activites.find((a) => a.id === id);

  function revenir() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/activites');
    }
  }

  if (!activite) {
    return (
      <View style={styles.container}>
        <Text style={styles.erreur}>Activité introuvable</Text>
        <Pressable style={styles.btnRetour} onPress={revenir}>
          <Text style={styles.btnText}>Retour aux activités</Text>
        </Pressable>
      </View>
    );
  }

  const restantes = activite.capacite - activite.inscrits;
  const estComplet = restantes <= 0;

  return (
    <View style={styles.container}>
      <Text style={styles.categorie}>{activite.categorie}</Text>
      <Text style={styles.titre}>{activite.titre}</Text>
      <Text style={styles.description}>{activite.description}</Text>

      <View style={styles.infosBox}>
        <Text style={styles.info}>Lieu : {activite.lieu}</Text>
        <Text style={styles.info}>Capacité : {activite.capacite} places</Text>
        <Text style={styles.info}>Inscrits : {activite.inscrits}</Text>
        <Text style={[styles.statut, estComplet ? styles.complet : styles.dispo]}>
          Statut : {estComplet ? 'Complet' : `${restantes} places libres`}
        </Text>
      </View>

      <Pressable style={styles.btnRetour} onPress={revenir}>
        <Text style={styles.btnText}>Retour</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  categorie: {
    alignSelf: 'flex-start',
    backgroundColor: '#dceaff',
    color: '#1e4e8c',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    fontWeight: '600',
    textTransform: 'capitalize',
    marginBottom: 8,
  },
  titre: { fontSize: 24, fontWeight: 'bold', color: '#0f294a', marginBottom: 12 },
  description: { fontSize: 16, color: '#334155', marginBottom: 20, lineHeight: 22 },
  infosBox: {
    backgroundColor: '#f8fafc',
    padding: 16,
    borderRadius: 12,
    gap: 10,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  info: { fontSize: 16, color: '#1e293b' },
  statut: { fontSize: 16, fontWeight: 'bold', marginTop: 4 },
  dispo: { color: '#166534' },
  complet: { color: '#b91c1c' },
  erreur: { fontSize: 20, fontWeight: 'bold', color: '#b91c1c', marginBottom: 20 },
  btnRetour: {
    backgroundColor: '#0f294a',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  btnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});