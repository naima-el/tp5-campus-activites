import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Activite } from '../data/activites';

type Props = {
  activite: Activite;
};

export default function CarteActivite({ activite }: Props) {
  const restantes = activite.capacite - activite.inscrits;
  const estComplet = restantes <= 0;

  return (
    <Link
      href={{
        pathname: '/activites/[id]',
        params: { id: activite.id },
      }}
      asChild
    >
      <Pressable style={styles.carte}>
        <View style={styles.header}>
          <Text style={styles.titre} numberOfLines={2}>
            {activite.titre}
          </Text>
          <Text style={styles.categorie}>{activite.categorie}</Text>
        </View>

        <Text style={[styles.statut, estComplet ? styles.complet : styles.dispo]}>
          {estComplet ? 'Complet' : `${restantes} places restantes`}
        </Text>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  carte: {
    backgroundColor: '#f4f7fb',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#d0dcef',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  titre: {
    flex: 1,
    fontSize: 17,
    fontWeight: 'bold',
    color: '#0f294a',
  },
  categorie: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1e4e8c',
    backgroundColor: '#dceaff',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    textTransform: 'capitalize',
  },
  statut: {
    fontSize: 14,
    fontWeight: '600',
  },
  dispo: {
    color: '#166534',
  },
  complet: {
    color: '#b91c1c',
  },
});