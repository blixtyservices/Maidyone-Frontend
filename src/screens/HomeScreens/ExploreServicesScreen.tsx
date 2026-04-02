import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  Image,
  Platform,
  FlatList,
  TextInput,
} from 'react-native';
import {Colors} from '../../constants/colors';
import {wp, hp, fp} from '../../constants/responsive';
import Images from '../../assets/images';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../../navigation/AppNavigator';
import LinearGradient from 'react-native-linear-gradient';

import {Fonts} from '../../constants/fonts';
type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'ExploreServices'>;
};

const getServiceImage = (key: string) => {
  switch (key) {
    case 'bucket':
      return Images.bucket;
    case 'brush':
      return Images.brush;
    default:
      return Images.bucket;
  }
};

// Most Popular Services data
const mostPopularServices = [
  {
    name: 'Moping at\nhome',
    price: '₹99 - 149',
    time: '35 min Away',
    image: 'bucket',
  },
  {
    name: 'Cloth\nwashing',
    price: '₹199 - ₹299',
    time: '20 min Away',
    image: 'brush',
  },
  {
    name: 'Moping at\nhome',
    price: '₹49 - 99',
    time: '15 min Away',
    image: 'bucket',
  },
  {
    name: 'Room\nCleaning',
    price: '₹199 - ₹299',
    time: '30 min Away',
    image: 'brush',
  },
  {
    name: 'Bathroom\nCleaning',
    price: '₹149 - 199',
    time: '25 min Away',
    image: 'bucket',
  },
  {
    name: 'Deep\nCleaning',
    price: '₹299 - 499',
    time: '40 min Away',
    image: 'brush',
  },
];

// Rebook Services data
const rebookServices = [
  {
    name: 'Moping at home',
    price: '₹99 - 149',
    time: '25 min Away',
    image: 'brush',
  },
  {
    name: 'Room Cleaning',
    price: '₹149 - 199',
    time: '25 min Away',
    image: 'bucket',
  },
  {
    name: 'Bathroom Cleaning',
    price: '₹199 - 299',
    time: '30 min Away',
    image: 'brush',
  },
  {
    name: 'Deep Cleaning',
    price: '₹299 - 399',
    time: '35 min Away',
    image: 'bucket',
  },
];

// Category data for circular icons
const exploreCategories = [
  {name: 'Moping', image: 'brush'},
  {name: 'Clothes', image: 'bucket'},
  {name: 'Press', image: 'brush'},
  {name: 'Floor Cleaning', image: 'bucket'},
  {name: 'Utensil Wash', image: 'brush'},
  {name: 'Room Cleaning', image: 'bucket'},
  {name: 'Bathroom', image: 'brush'},
  {name: 'Kitchen', image: 'bucket'},
  {name: 'Deep Clean', image: 'brush'},
  {name: 'Sofa Clean', image: 'bucket'},
  {name: 'Carpet', image: 'brush'},
  {name: 'Window', image: 'bucket'},
  {name: 'Dusting', image: 'brush'},
  {name: 'Laundry', image: 'bucket'},
  {name: 'Gardening', image: 'brush'},
];

const ExploreServicesScreen = ({navigation}: Props) => {
  const [searchText, setSearchText] = useState('');

  const handleHelpPress = () => {
    navigation.navigate('HelpSupport');
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={Colors.white} barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}>
          <Image
            source={Images.back}
            style={styles.backIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Explore Services</Text>
        <TouchableOpacity style={styles.helpBtn} onPress={handleHelpPress}>
          <Image
            source={Images.help1}
            style={styles.helpIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Image
              source={Images.search}
              style={styles.searchIcon}
              resizeMode="contain"
            />
            <TextInput
              style={styles.searchInput}
              placeholder="Search services..."
              placeholderTextColor={Colors.textSecondary}
              value={searchText}
              onChangeText={setSearchText}
            />
            {searchText.length > 0 && (
              <TouchableOpacity onPress={() => setSearchText('')}>
                <Text style={styles.clearText}>✕</Text>
              </TouchableOpacity>
            )}
          </View>
          <TouchableOpacity style={styles.filterBtn}>
            <Image
              source={Images.filter1}
              style={styles.filterIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>

        {/* Explore Categories Grid */}
        <View style={styles.categoriesSection}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <View style={styles.categoriesGrid}>
            {exploreCategories.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.categoryItem}
                onPress={() => navigation.navigate('SelectService')}>
                <View style={styles.categoryCircle}>
                  <Image
                    source={getServiceImage(item.image)}
                    style={styles.categoryIcon}
                    resizeMode="contain"
                  />
                </View>
                <Text style={styles.categoryName} numberOfLines={2}>
                  {item.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Most Popular Services Section */}
        <View style={styles.sectionSpacing}>
          <Text style={styles.sectionTitle}>Most Popular services</Text>
          <FlatList
            horizontal
            data={mostPopularServices}
            showsHorizontalScrollIndicator={false}
            keyExtractor={(_, i) => `most-${i}`}
            contentContainerStyle={styles.horizontalList}
            renderItem={({item}) => (
              <TouchableOpacity
                style={styles.mostBookedCard}
                onPress={() => navigation.navigate('SelectService')}>
                <View style={styles.mostBookedInfo}>
                  <Text style={styles.mostBookedName}>{item.name}</Text>
                  <Text style={styles.mostBookedPrice}>{item.price}</Text>
                  {item.time ? (
                    <Text style={styles.mostBookedTime}>{item.time}</Text>
                  ) : null}
                </View>
                <Image
                  source={getServiceImage(item.image)}
                  style={styles.mostBookedImage}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            )}
          />
        </View>

        {/* Rebook Your Last Service Section */}
        <View style={styles.sectionSpacing}>
          <Text style={styles.sectionTitle}>Rebook Your Last Service</Text>
          <Text style={styles.rebookSubtitle}>
            Book the same service again in seconds
          </Text>
          <FlatList
            horizontal
            data={rebookServices}
            showsHorizontalScrollIndicator={false}
            keyExtractor={(_, i) => `rebook-${i}`}
            contentContainerStyle={styles.rebookList}
            renderItem={({item}) => (
              <TouchableOpacity
                onPress={() => navigation.navigate('SelectService')}>
                <LinearGradient
                  colors={['#06B6D4', '#1496A3']}
                  start={{x: 0, y: 0}}
                  end={{x: 1, y: 0}}
                  style={styles.rebookCard}>
                  <View style={styles.rebookInfo}>
                    <Text style={styles.rebookName}>{item.name}</Text>
                    <Text style={styles.rebookPrice}>{item.price}</Text>
                    {item.time ? (
                      <Text style={styles.rebookTime}>{item.time}</Text>
                    ) : null}
                  </View>
                  <Image
                    source={getServiceImage(item.image)}
                    style={styles.rebookImage}
                    resizeMode="contain"
                  />
                </LinearGradient>
              </TouchableOpacity>
            )}
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.screenBackground,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    paddingTop:
      Platform.OS === 'android'
        ? (StatusBar.currentHeight || 0) + hp(1)
        : hp(6),
    paddingBottom: hp(1.5),
    paddingHorizontal: wp(4),
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  backBtn: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    width: wp(10),
    height: wp(10),
  },
  helpBtn: {
    width: wp(8),
    height: wp(4.5),
    borderRadius: wp(4.5),
    justifyContent: 'center',
    alignItems: 'center',
  },
  helpIcon: {
    width: wp(8),
    height: wp(8),
  },
  headerTitle: {
    fontSize: fp(18),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
  scrollContent: {
    padding: wp(4),
    paddingBottom: hp(3),
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(3),
    marginBottom: hp(2),
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: wp(3),
    paddingHorizontal: wp(3),
    height: hp(5.5),
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  searchIcon: {
    width: wp(5),
    height: wp(5),
    tintColor: Colors.textSecondary,
    marginRight: wp(2),
  },
  searchInput: {
    flex: 1,
    fontSize: fp(14),
    color: Colors.textDark,
    paddingVertical: 0,
  },
  clearText: {
    fontSize: fp(16),
    color: Colors.textSecondary,
    paddingHorizontal: wp(1),
  },
  filterBtn: {
    width: hp(5.5),
    height: hp(5.5),
    backgroundColor: Colors.white,
    borderRadius: wp(3),
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  filterIcon: {
    width: wp(5),
    height: wp(5),
    tintColor: Colors.primary,
  },
  categoriesSection: {
    marginBottom: hp(2),
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    gap: wp(4),
    marginTop: hp(1),
  },
  categoryItem: {
    alignItems: 'center',
    width: wp(20),
  },
  categoryCircle: {
    width: wp(16),
    height: wp(16),
    borderRadius: wp(8),
    backgroundColor: '#E6F7F7',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: hp(0.5),
  },
  categoryIcon: {
    width: wp(8),
    height: wp(8),
  },
  categoryName: {
    fontSize: fp(11),
    color: Colors.textDark,
    fontFamily: Fonts.Medium,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: fp(16),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    marginBottom: hp(1.2),
  },
  sectionSpacing: {
    marginTop: hp(2),
  },
  horizontalList: {
    gap: wp(3),
    paddingRight: wp(2),
    paddingTop: hp(0.5),
    paddingBottom: hp(0.5),
  },
  mostBookedCard: {
    backgroundColor: Colors.white,
    borderRadius: wp(3),
    padding: wp(2),
    width: wp(42),
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.08,
    shadowRadius: 3,
    marginBottom: hp(1),
    marginTop: hp(1),
  },
  mostBookedInfo: {
    flex: 1,
  },
  mostBookedImage: {
    width: wp(16),
    height: wp(14),
  },
  mostBookedName: {
    fontSize: fp(12),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
  mostBookedPrice: {
    fontSize: fp(11),
    color: Colors.primary,
    fontFamily: Fonts.Bold,
    marginTop: hp(0.3),
  },
  mostBookedTime: {
    fontSize: fp(9),
    color: Colors.textSecondary,
    marginTop: hp(0.3),
  },
  rebookSubtitle: {
    fontSize: fp(12),
    color: Colors.textSecondary,
    marginBottom: hp(1),
  },
  rebookList: {
    gap: wp(3),
    paddingRight: wp(2),
  },
  rebookCard: {
    width: wp(42),
    borderRadius: wp(3),
    padding: wp(2.2),
    flexDirection: 'row',
    alignItems: 'center',
  },
  rebookInfo: {
    flex: 1,
  },
  rebookImage: {
    width: wp(16),
    height: wp(16),
  },
  rebookName: {
    fontSize: fp(12),
    fontFamily: Fonts.Bold,
    color: Colors.white,
  },
  rebookPrice: {
    fontSize: fp(11),
    color: 'rgba(255,255,255,0.85)',
    fontFamily: Fonts.Bold,
  },
  rebookTime: {
    fontSize: fp(9),
    color: 'rgba(255,255,255,0.6)',
    marginTop: hp(0.3),
  },
});

export default ExploreServicesScreen;
