import React, { useState } from 'react';
import {View, Text, StyleSheet, TextInput, Pressable, FlatList} from 'react-native';
type Categorie = 'Cours' | 'Transport' | 'Vie';
type Depense = {
  id: number;
  libelle: string;
  montant: number;
  categorie: Categorie;
  validee: boolean;
};
const depensesInitiales: Depense[] = [
  {
    id: 1,
    libelle: 'Cahier',
    montant: 35,
    categorie: 'Cours',
    validee: true
  },
  {
    id: 2,
    libelle: 'Transport',
    montant: 20,
    categorie: 'Transport',
    validee: false
  },
  {
    id: 3,
    libelle: 'Livre',
    montant: 120,
    categorie: 'Cours',
    validee: true
  },
  {
    id: 4,
    libelle: 'Café',
    montant: 15,
    categorie: 'Vie',
    validee: false
  }
];
export default function App(){
const [depenses, setDepenses] = useState<Depense[]>(depensesInitiales);
const [libelle, setLibelle] = useState('');
const [montant, setMontant] = useState('');
const [categorie, setCategorie] = useState<Categorie>('Cours');
const [erreur, setErreur] = useState('');
const [prochainId, setProchainId] = useState(5);
const [idEnModification, setIdEnModification] = useState<number | null>(null);
const [filtre, setFiltre] = useState('Toutes');
const ajouterDepense = () => {
  const nom = libelle.trim();
  const prix = montant.replace(',', '.').trim();
  if (nom === '') {
    setErreur('Veuillez saisir un libellé.');
    return;
  }
  if (prix === '' || isNaN(Number(prix)) || Number(prix) <= 0) {
    setErreur('Veuillez saisir un montant valide.');
    return;
  }
  if (!/^\d+(\.\d{1,2})?$/.test(prix)) {
    setErreur('Maximum deux chiffres après la virgule.');
    return;
  }
if (idEnModification !== null) {
  setDepenses(
    depenses.map((item) =>
      item.id === idEnModification
        ? {
            ...item,
            libelle: nom,
            montant: Number(prix),
            categorie: categorie
          }
        : item
    )
  );
} else {
  const nouvelleDepense: Depense = {
    id: prochainId,
    libelle: nom,
    montant: Number(prix),
    categorie: categorie,
    validee: false
  };
  setDepenses([...depenses, nouvelleDepense]);
  setProchainId(prochainId + 1);
}
  setIdEnModification(null);
  setLibelle('');
  setMontant('');
  setCategorie('Cours');
  setErreur('');
};
const changerStatut = (id: number) => {
  setDepenses(
    depenses.map((item) =>
      item.id === id
        ? { ...item, validee: !item.validee }
        : item
    )
  );
};
const supprimerDepense = (id: number) => {

  setDepenses(
    depenses.filter((item) => item.id !== id)
  );

  if (idEnModification === id) {
    setIdEnModification(null);
    setLibelle('');
    setMontant('');
    setCategorie('Cours');
    setErreur('');
  }

};
const modifierDepense = (item: Depense) => {
  setLibelle(item.libelle);
  setMontant(item.montant.toString());
  setCategorie(item.categorie);

  setIdEnModification(item.id);
  setErreur('');
};
const depensesFiltrees = depenses.filter((item) =>
  filtre === 'Toutes' || !item.validee
);
const total = depenses.reduce(
  (somme, item) => somme + item.montant, 0
);
const totalValide = depenses
  .filter((item) => item.validee)
  .reduce((somme, item) => somme + item.montant, 0);
const totalAttente = depenses
  .filter((item) => !item.validee)
  .reduce((somme, item) => somme + item.montant, 0);
const budgetRestant = 200 - total;
const nombreDepenses = depenses.length;
return (
  <View style={styles.container}>

    <Text style={styles.titre}>CampusBudget</Text>

    <Text style={styles.sousTitre}>
      Mes dépenses étudiantes
    </Text>
<View style={styles.statistiques}>

  <Text style={styles.statText}>
    Nombre de dépenses : {nombreDepenses}
  </Text>

  <Text style={styles.statText}>
    Total : {total} MAD
  </Text>

  <Text style={styles.statText}>
    Validé : {totalValide} MAD
  </Text>

  <Text style={styles.statText}>
    En attente : {totalAttente} MAD
  </Text>

  <Text style={styles.statText}>
    {budgetRestant >= 0
      ? `Budget restant : ${budgetRestant} MAD`
      : `Budget dépassé de ${Math.abs(budgetRestant)} MAD`}
  </Text>
</View>
<TextInput
  style={styles.input}
  placeholder="Libellé de la dépense"
  value={libelle}
  onChangeText={setLibelle}
/>
<TextInput
  style={styles.input}
  placeholder="Montant en MAD"
  value={montant}
  onChangeText={setMontant}
  keyboardType="decimal-pad"
/>
<View style={styles.selecteur}>

  {(['Cours', 'Transport', 'Vie'] as Categorie[]).map((cat) => (
    <Pressable
      key={cat}
      style={styles.option}
      onPress={() => setCategorie(cat)}
    >
      <Text style={[
        styles.texteOption,
        categorie === cat && styles.optionActive
      ]}>
        {cat}
      </Text>

      {categorie === cat && (
        <View style={styles.soulignement} />
      )}
    </Pressable>
  ))}

</View>
<Text>Catégorie choisie : {categorie}</Text>
{erreur !== '' && (
  <Text style={styles.erreur}>{erreur}</Text>
)}
<Pressable
  style={styles.bouton}
  onPress={ajouterDepense}
>
  <Text style={styles.texteBouton}>
    {idEnModification !== null ? 'Enregistrer' : 'Ajouter'}
  </Text>
</Pressable>

{idEnModification !== null && (
  <Pressable
    style={styles.boutonSupprimer}
    onPress={() => {
      setIdEnModification(null);
      setLibelle('');
      setMontant('');
      setCategorie('Cours');
      setErreur('');
    }}
  >
    <Text style={styles.texteSupprimer}>
      Annuler
    </Text>
  </Pressable>
)}
<View style={styles.selecteur}>

  {(['Toutes', 'En attente']).map((f) => (
    <Pressable
      key={f}
      style={styles.option}
      onPress={() => setFiltre(f)}
    >
      <Text style={[
        styles.texteOption,
        filtre === f && styles.optionActive
      ]}>
        {f}
      </Text>

      {filtre === f && (
        <View style={styles.soulignement} />
      )}
    </Pressable>
  ))}

</View>
<FlatList
      data={depensesFiltrees}
      keyExtractor={(item) => item.id.toString()}
      ListEmptyComponent={<Text style={styles.info}>Aucune dépense disponible.</Text>}
      renderItem={({ item }) => (
        <View style={styles.carte}>
          <Text style={styles.libelle}>
            {item.libelle} : {item.montant} MAD
          </Text>
          <Text style={styles.info}>
            {item.categorie} | {item.validee ? 'Validée' : 'En attente'}
          </Text>
           <Pressable style={styles.boutonAction}onPress={() => changerStatut(item.id)}>
             <Text style={styles.texteAction}>{item.validee ? 'Remettre en attente' : 'Valider'}</Text>
           </Pressable>
           <Pressable style={styles.boutonSupprimer}onPress={() => supprimerDepense(item.id)}>
             <Text style={styles.texteSupprimer}>Supprimer</Text>
           </Pressable>
           <Pressable style={styles.boutonAction}onPress={() => modifierDepense(item)}>
             <Text style={styles.texteAction}>Modifier</Text>
           </Pressable>
        </View>
      )}
    />
  </View>
);
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F6FC',
    padding: 20,
  },
  titre: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#123B75',
    textAlign: 'center',
  },
  sousTitre: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
  },
  carte: {
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D5DFEF',
  },
  libelle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#123B75',
  },
  info: {
    fontSize: 14,
    color: '#555',
    marginTop: 5,
  },
 statistiques: {
   backgroundColor: '#DCE8F8',
   padding: 15,
   borderRadius: 10,
   marginBottom: 20,
 },
  statText: {
   fontSize: 16,
   color: '#123B75',
   marginBottom: 5,
   fontWeight: '600',
},
input: {
  backgroundColor: 'white',
  borderWidth: 1,
  borderColor: '#D5DFEF',
  borderRadius: 10,
  padding: 12,
  marginBottom: 10,
  fontSize: 16,
},
categories: {
  flexDirection: 'row',
  justifyContent: 'space-around',
  marginVertical: 10,
},
erreur: {
  color: 'red',
  marginVertical: 8,
  fontSize: 14,
},
bouton: {
  backgroundColor: '#123B75',
  padding: 14,
  borderRadius: 10,
  alignItems: 'center',
  marginBottom: 15,
},
texteBouton: {
  color: 'white',
  fontSize: 17,
  fontWeight: 'bold',
},
boutonAction: {
  backgroundColor: '#123B75',
  padding: 10,
  borderRadius: 8,
  marginTop: 10,
  alignItems: 'center',
},
texteAction: {
  color: 'white',
  fontSize: 15,
  fontWeight: 'bold',
},
boutonSupprimer: {
  backgroundColor: '#C62828',
  padding: 10,
  borderRadius: 8,
  marginTop: 8,
  alignItems: 'center',
},
texteSupprimer: {
  color: 'white',
  fontSize: 15,
  fontWeight: 'bold',
},
selecteur: {
  flexDirection: 'row',
  justifyContent: 'space-around',
  marginVertical: 15,
  borderBottomWidth: 1,
  borderBottomColor: '#D5DFEF',
},

option: {
  flex: 1,
  alignItems: 'center',
  paddingVertical: 12,
},

texteOption: {
  fontSize: 16,
  color: '#777777',
  fontWeight: '500',
},

optionActive: {
  color: '#123B75',
  fontWeight: 'bold',
},

soulignement: {
  height: 3,
  backgroundColor: '#123B75',
  width: '65%',
  borderRadius: 5,
  marginTop: 8,
},
});