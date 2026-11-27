import { StyleSheet, Image, FlatList, Pressable, Text } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { productsSlice } from '../store/productsSlice';

export default function ProductsScreen({ navigation }) {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.products);

  return (
    <FlatList
      data={products}
      renderItem={({ item }) => (
        <Pressable
          style={styles.itemContainer}
          onPress={() => {
            // mettre à jour le produit sélectionné
            dispatch(productsSlice.actions.setSelectedProduct(item.id));
            navigation.navigate('Product Detail');
          }}
        >
          <Image source={{ uri: item.image }} style={styles.image} />
          <Text style={styles.name} numberOfLines={1}>
            {item.name}
          </Text>
          <Text style={styles.price}>${item.price.toFixed(2)}</Text>
        </Pressable>
      )}
      numColumns={2}
      keyExtractor={(item) => item.id.toString()}
    />
  );
}

const styles = StyleSheet.create({
  image: {
    width: '100%',
    aspectRatio: 1,
  },
  itemContainer: {
    width: '50%',
    padding: 5,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 4,
  },
  price: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '700',
  },
});