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
  navigation: NativeStackNavigationProp<RootStackParamList, 'AllServices'>;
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

// All Services data with alternating taller cards pattern
// Pattern: Left column gets tall at indices 0,2,4... Right column gets tall at indices 1,3,5...
const allServices = [
  {
    name: 'Bathroom\nCleaning',
    price: '₹149 - ₹199',
    image: 'brush',
    tall: true,
  }, // Left column - tall
  {name: 'Utensil Washing', price: '₹149 - ₹199', image: 'bucket', tall: false}, // Right column - normal
  {
    name: 'Kitchen Cleaning\n(Basic)',
    price: '₹149 - ₹199',
    image: 'bucket',
    tall: false,
  }, // Left column - normal
  {name: 'Bathroom', price: '₹149 - ₹199', image: 'brush', tall: true}, // Right column - tall
  {name: 'Floor Mopping', price: '₹99 - ₹149', image: 'brush', tall: true}, // Left column - tall
  {name: 'Room Cleaning', price: '₹199 - ₹299', image: 'bucket', tall: false}, // Right column - normal
  {name: 'Cloth Washing', price: '₹199 - ₹299', image: 'brush', tall: false}, // Left column - normal
  {name: 'Ironing Service', price: '₹99 - ₹149', image: 'bucket', tall: true}, // Right column - tall
  {name: 'Deep Cleaning', price: '₹299 - ₹499', image: 'brush', tall: true}, // Left column - tall
  {name: 'Sofa Cleaning', price: '₹249 - ₹399', image: 'bucket', tall: false}, // Right column - normal
  {name: 'Carpet Cleaning', price: '₹199 - ₹349', image: 'brush', tall: false}, // Left column - normal
  {name: 'Window Cleaning', price: '₹99 - ₹199', image: 'bucket', tall: true}, // Right column - tall
  {name: 'AC Service', price: '₹399 - ₹599', image: 'brush', tall: true}, // Left column - tall
  {
    name: 'Plumbing Service',
    price: '₹199 - ₹399',
    image: 'bucket',
    tall: false,
  }, // Right column - normal
  {
    name: 'Electrical Service',
    price: '₹249 - ₹449',
    image: 'brush',
    tall: false,
  }, // Left column - normal
  {name: 'Pest Control', price: '₹499 - ₹799', image: 'bucket', tall: true}, // Right column - tall
];

// Split services into left and right columns for the ServicesGrid layout
const leftColumnServices = allServices.filter((_, index) => index % 2 === 0);
const rightColumnServices = allServices.filter((_, index) => index % 2 === 1);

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

const AllServicesScreen = ({navigation}: Props) => {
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
        <Text style={styles.headerTitle}>Service Category</Text>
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

        {/* Explore Services Section */}
        <View style={styles.servicesSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Explore Services</Text>
          </View>
          <View style={styles.servicesGrid}>
            <View style={styles.servicesColumnLeft}>
              {leftColumnServices.map((item, index) => (
                <TouchableOpacity
                  key={`left-${index}`}
                  style={[
                    styles.serviceCard,
                    item.tall && styles.serviceCardTall,
                  ]}
                  onPress={() => navigation.navigate('SelectService')}>
                  <View style={styles.serviceCardInfo}>
                    <Text style={styles.serviceCardName}>{item.name}</Text>
                    <Text style={styles.serviceCardPrice}>{item.price}</Text>
                  </View>
                  <Image
                    source={getServiceImage(item.image)}
                    style={styles.serviceCardImage}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              ))}
            </View>
            <View style={styles.servicesColumnRight}>
              {rightColumnServices.map((item, index) => (
                <TouchableOpacity
                  key={`right-${index}`}
                  style={[
                    styles.serviceCard,
                    item.tall && styles.serviceCardTall,
                  ]}
                  onPress={() => navigation.navigate('SelectService')}>
                  <View style={styles.serviceCardInfo}>
                    <Text style={styles.serviceCardName}>{item.name}</Text>
                    <Text style={styles.serviceCardPrice}>{item.price}</Text>
                  </View>
                  <Image
                    source={getServiceImage(item.image)}
                    style={styles.serviceCardImage}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              ))}
            </View>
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
  },
  servicesSection: {
    marginBottom: hp(1),
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp(1.2),
  },
  sectionTitle: {
    fontSize: fp(16),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
  servicesGrid: {
    flexDirection: 'row',
    gap: wp(3),
    marginBottom: hp(1),
  },
  servicesColumnLeft: {
    flex: 1,
    gap: hp(1.5),
  },
  servicesColumnRight: {
    flex: 1,
    gap: hp(1.5),
  },
  serviceCard: {
    backgroundColor: Colors.white,
    borderRadius: wp(3),
    padding: wp(3),
    minHeight: hp(12),
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.08,
    shadowRadius: 3,
    position: 'relative',
  },
  serviceCardTall: {
    minHeight: hp(16),
  },
  serviceCardInfo: {
    flex: 1,
  },
  serviceCardImage: {
    width: wp(18),
    height: wp(16),
    position: 'absolute',
    right: wp(1),
    bottom: hp(1),
  },
  serviceCardName: {
    fontSize: fp(12),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    marginBottom: hp(0.3),
  },
  serviceCardPrice: {
    fontSize: fp(10),
    color: Colors.primary,
    fontFamily: Fonts.Bold,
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

export default AllServicesScreen;
