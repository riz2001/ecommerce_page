// app/ProductDetailsScreen.tsx
import { useRouter } from "expo-router";

import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";

// Mock related products
const relatedProducts = [
  {
    id: "1",
    name: "Cucina Chicken Burger 10x gm",
    price: "AED 115",
    image: "https://th.bing.com/th/id/OIP.v4mbTq6Q_8qVN5MYI8XOEgHaFG?w=221&h=180&c=7&r=0&o=7&dpr=1.1&pid=1.7&rm=3",
    discount: "30% OFF",
  },
  {
    id: "2",
    name: "Parisons Liberty Premium Tea",
    price: "AED 115",
    image: "https://th.bing.com/th/id/OIP.v4mbTq6Q_8qVN5MYI8XOEgHaFG?w=221&h=180&c=7&r=0&o=7&dpr=1.1&pid=1.7&rm=3",
  },
];

export default function ProductDetailsScreen() {
  const router = useRouter(); // ✅ instead of navigation

  const [quantity, setQuantity] = useState(1);
  const [selectedUnit, setSelectedUnit] = useState("Per Carton");
  const [expanded, setExpanded] = useState<{ [key: string]: boolean }>({
    details: false,
    know: false,
  });

  const handleAddToCart = () => {
    Alert.alert("Added to Cart", "Your item has been added to the cart.");
    router.push("/cart"); // ✅ Navigate to app/cart.tsx
  };





  const toggleExpand = (section: string) => {
    setExpanded((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <ScrollView>
        {/* Product Image */}
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: "https://th.bing.com/th/id/OIP.v4mbTq6Q_8qVN5MYI8XOEgHaFG?w=221&h=180&c=7&r=0&o=7&dpr=1.1&pid=1.7&rm=3" }}
            style={styles.productImage}
          />
          {/* Discount Badge */}
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>30% OFF</Text>
          </View>
          {/* Wishlist Heart */}
          <TouchableOpacity style={styles.heartIcon}>
            <Ionicons name="heart-outline" size={22} color="red" />
          </TouchableOpacity>
        </View>

        {/* Product Info */}
        <View style={styles.infoContainer}>
          <Text style={styles.productTitle}>Cucina French Frie</Text>
          <Text style={styles.price}>AED 115</Text>

          {/* Quantity Selector */}
          <View style={styles.quantityContainer}>
            <TouchableOpacity
              style={styles.qtyButton}
              onPress={() => setQuantity((q) => Math.max(1, q - 1))}
            >
              <Text style={styles.qtyText}>-</Text>
            </TouchableOpacity>
            <Text style={styles.qtyValue}>{quantity}</Text>
            <TouchableOpacity
              style={styles.qtyButton}
              onPress={() => setQuantity((q) => q + 1)}
            >
              <Text style={styles.qtyText}>+</Text>
            </TouchableOpacity>
            {/* Dropdown */}
            <Picker
              selectedValue={selectedUnit}
              style={styles.picker}
              onValueChange={(itemValue) => setSelectedUnit(itemValue)}
            >
              <Picker.Item label="Per Carton" value="Per Carton" />
              <Picker.Item label="Per Piece" value="Per Piece" />
            </Picker>
          </View>

          {/* Chat With Us */}
          <TouchableOpacity style={styles.chatButton}>
            <Ionicons name="logo-whatsapp" size={20} color="green" />
            <Text style={styles.chatText}>Chat with us</Text>
          </TouchableOpacity>

          {/* Expandable Sections */}
          <TouchableOpacity
            style={styles.expandable}
            onPress={() => toggleExpand("details")}
          >
            <Text style={styles.expandTitle}>Product Details</Text>
            <Ionicons
              name={expanded.details ? "chevron-up" : "chevron-down"}
              size={18}
              color="gray"
            />
          </TouchableOpacity>
          {expanded.details && (
            <Text style={styles.expandContent}>
              Case instructions, Pack Contains
            </Text>
          )}

          <TouchableOpacity
            style={styles.expandable}
            onPress={() => toggleExpand("know")}
          >
            <Text style={styles.expandTitle}>Know your Product</Text>
            <Ionicons
              name={expanded.know ? "chevron-up" : "chevron-down"}
              size={18}
              color="gray"
            />
          </TouchableOpacity>
          {expanded.know && (
            <Text style={styles.expandContent}>Product description...</Text>
          )}

          {/* Related Products */}
          <Text style={styles.relatedTitle}>Related Products</Text>
          <FlatList
            data={relatedProducts}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => (
              <View style={styles.relatedCard}>
                <Image source={{ uri: item.image }} style={styles.relatedImg} />
                {item.discount && (
                  <View style={styles.discountBadgeSmall}>
                    <Text style={styles.discountTextSmall}>{item.discount}</Text>
                  </View>
                )}
                <Text style={styles.relatedName}>{item.name}</Text>
                <Text style={styles.relatedPrice}>{item.price}</Text>
                <TouchableOpacity style={styles.optionButton}>
                  <Text style={styles.optionText}>Select Option</Text>
                </TouchableOpacity>
              </View>
            )}
          />
        </View>
      </ScrollView>

      {/* Footer Add to Cart */}
      <View style={styles.footer}>
        <Text style={styles.footerPrice}>AED 115</Text>
        <TouchableOpacity style={styles.addButton} onPress={handleAddToCart}>
          <Text style={styles.addButtonText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  imageContainer: { position: "relative", alignItems: "center" },
  productImage: { width: "100%", height: 250, resizeMode: "contain" },
  discountBadge: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "#0099FF",
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 5,
  },
  discountText: { color: "#fff", fontSize: 12, fontWeight: "bold" },
  heartIcon: { position: "absolute", top: 10, left: 10 },
  infoContainer: { padding: 15 },
  productTitle: { fontSize: 18, fontWeight: "600", marginBottom: 5 },
  price: { fontSize: 16, color: "#222", marginBottom: 10 },
  quantityContainer: { flexDirection: "row", alignItems: "center", marginBottom: 15 },
  qtyButton: {
    width: 35,
    height: 35,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
  },
  qtyText: { fontSize: 18 },
  qtyValue: { marginHorizontal: 10, fontSize: 16 },
  picker: { flex: 1, marginLeft: 10, height: 35 },
  chatButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E6F9EC",
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
  },
  chatText: { marginLeft: 8, color: "green", fontWeight: "500" },
  expandable: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  expandTitle: { fontSize: 15, fontWeight: "500" },
  expandContent: { fontSize: 14, color: "gray", marginBottom: 10 },
  relatedTitle: { fontSize: 16, fontWeight: "600", marginVertical: 10 },
  relatedCard: {
    width: 150,
    padding: 10,
    backgroundColor: "#fff",
    borderRadius: 8,
    marginRight: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  relatedImg: { width: "100%", height: 100, resizeMode: "contain" },
  discountBadgeSmall: {
    position: "absolute",
    top: 5,
    right: 5,
    backgroundColor: "#0099FF",
    paddingHorizontal: 4,
    borderRadius: 4,
  },
  discountTextSmall: { color: "#fff", fontSize: 10 },
  relatedName: { fontSize: 13, fontWeight: "500", marginTop: 5 },
  relatedPrice: { fontSize: 13, color: "#444", marginVertical: 4 },
  optionButton: {
    borderWidth: 1,
    borderColor: "#0099FF",
    paddingVertical: 6,
    borderRadius: 6,
    alignItems: "center",
  },
  optionText: { color: "#0099FF", fontSize: 13, fontWeight: "500" },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 15,
    borderTopWidth: 1,
    borderColor: "#eee",
    backgroundColor: "#fff",
  },
  footerPrice: { fontSize: 16, fontWeight: "600" },
  addButton: {
    backgroundColor: "#007BFF",
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 8,
  },
  addButtonText: { color: "#fff", fontWeight: "600", fontSize: 15 },
});
