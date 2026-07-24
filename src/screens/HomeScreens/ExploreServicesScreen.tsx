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
  Modal,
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
    case 'sofa':
      return Images.sofa;
    case 'bathroom':
      return Images.bathroom;
    case 'bucket':
      return Images.bucket;
    case 'brush':
      return Images.brush;
    default:
      return Images.sofa;
  }
};

// Shuffle function to randomize array
const shuffleArray = (array: any[]) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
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

// Explore Services data for cards - with additional entries
const exploreServicesData = [
  {name: 'Sofa\nCleaning', price: '₹149 - ₹199', image: 'sofa'},
  {name: 'Bathroom\nCleaning', price: '₹149 - ₹199', image: 'bathroom'},
  {name: 'Sofa\nCleaning', price: '₹149 - ₹199', image: 'sofa'},
  {name: 'Bathroom\nCleaning', price: '₹149 - ₹199', image: 'bathroom'},
  {name: 'Sofa\nCleaning', price: '₹199 - ₹299', image: 'sofa'},
  {name: 'Bathroom\nCleaning', price: '₹299 - ₹399', image: 'bathroom'},
  {name: 'Sofa\nCleaning', price: '₹249 - ₹349', image: 'sofa'},
  {name: 'Bathroom\nCleaning', price: '₹199 - ₹299', image: 'bathroom'},
  {name: 'Sofa\nCleaning', price: '₹149 - ₹249', image: 'sofa'},
  {name: 'Bathroom\nCleaning', price: '₹99 - ₹149', image: 'bathroom'},
];

// Shuffle the explore services
const exploreServices = shuffleArray(exploreServicesData);

// Explore More Services data - with additional entries
const exploreMoreServicesData = [
  {name: 'Sofa\nCleaning', price: '₹149 - ₹199', image: 'sofa'},
  {name: 'Bathroom\nCleaning', price: '₹149 - ₹199', image: 'bathroom'},
  {name: 'Sofa\nCleaning', price: '₹249 - ₹349', image: 'sofa'},
  {name: 'Bathroom\nCleaning', price: '₹199 - ₹299', image: 'bathroom'},
  {name: 'Sofa\nCleaning', price: '₹149 - ₹249', image: 'sofa'},
  {name: 'Bathroom\nCleaning', price: '₹99 - ₹149', image: 'bathroom'},
  {name: 'Sofa\nCleaning', price: '₹179 - ₹229', image: 'sofa'},
  {name: 'Bathroom\nCleaning', price: '₹129 - ₹179', image: 'bathroom'},
  {name: 'Sofa\nCleaning', price: '₹219 - ₹269', image: 'sofa'},
  {name: 'Bathroom\nCleaning', price: '₹259 - ₹309', image: 'bathroom'},
];

// Shuffle the explore more services
const exploreMoreServices = shuffleArray(exploreMoreServicesData);

const ExploreServicesScreen = ({navigation}: Props) => {
  const [searchText, setSearchText] = useState('');
  const [showFilter, setShowFilter] = useState(false);
  const [selectedRadius, setSelectedRadius] = useState('5 km');
  const [selectedPrice, setSelectedPrice] = useState('₹0 - ₹199');

  const handleHelpPress = () => {
    navigation.navigate('HelpCenter');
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
          <TouchableOpacity style={styles.filterBtn} onPress={() => setShowFilter(true)}>
            <Image
              source={Images.filter1}
              style={styles.filterIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>

        {/* Explore Services Grid */}
        <View style={styles.exploreServicesSection}>
          <Text style={styles.sectionTitle}>Explore Services</Text>
          <View style={styles.exploreServicesGrid}>
            {exploreServices.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.exploreServiceCard}
                onPress={() => navigation.navigate('SelectService')}>
                <View style={styles.exploreCardContent}>
                  <Image
                    source={getServiceImage(item.image)}
                    style={styles.exploreServiceIcon}
                    resizeMode="contain"
                  />
                  <View style={styles.exploreServiceInfo}>
                    <Text style={styles.exploreServiceName}>{item.name}</Text>
                    <Text style={styles.exploreServicePrice}>{item.price}</Text>
                  </View>
                  <Image
                    source={Images.rightarrow}
                    style={styles.exploreArrowIcon}
                    resizeMode="contain"
                  />
                </View>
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

        {/* Explore More Services Section */}
        <View style={styles.sectionSpacing}>
          <Text style={styles.sectionTitle}>Explore More</Text>
          <View style={styles.exploreServicesGrid}>
            {exploreMoreServices.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.exploreServiceCard}
                onPress={() => navigation.navigate('SelectService')}>
                <View style={styles.exploreCardContent}>
                  <Image
                    source={getServiceImage(item.image)}
                    style={styles.exploreServiceIcon}
                    resizeMode="contain"
                  />
                  <View style={styles.exploreServiceInfo}>
                    <Text style={styles.exploreServiceName}>{item.name}</Text>
                    <Text style={styles.exploreServicePrice}>{item.price}</Text>
                  </View>
                  <Image
                    source={Images.rightarrow}
                    style={styles.exploreArrowIcon}
                    resizeMode="contain"
                  />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Filter Modal */}
      <Modal
        visible={showFilter}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowFilter(false)}>
        <View style={styles.filterOverlay}>
          <View style={styles.filterContent}>
            <View style={styles.filterHeader}>
              <Text style={styles.filterTitle}>Filter Services</Text>
              <TouchableOpacity onPress={() => setShowFilter(false)}>
                <Image source={Images.cross} style={styles.filterCloseIcon} resizeMode="contain" />
              </TouchableOpacity>
            </View>

            <Text style={styles.filterSectionTitle}>Service Radius</Text>
            <View style={styles.filterOptionsGrid}>
              {['1 km', '3 km', '5 km', '10 km', '15 km', '20 km'].map(option => (
                <TouchableOpacity
                  key={option}
                  style={[styles.filterChip, selectedRadius === option && styles.filterChipActive]}
                  onPress={() => setSelectedRadius(option)}>
                  <Text style={[styles.filterChipText, selectedRadius === option && styles.filterChipTextActive]}>
                    {option}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.filterSectionTitle}>Price Range</Text>
            <View style={styles.filterOptionsGrid}>
              {['₹0 - ₹199', '₹200 - ₹499', '₹500 - ₹999', '₹1000 - ₹1999', '₹2000+'].map(option => (
                <TouchableOpacity
                  key={option}
                  style={[styles.filterChip, selectedPrice === option && styles.filterChipActive]}
                  onPress={() => setSelectedPrice(option)}>
                  <Text style={[styles.filterChipText, selectedPrice === option && styles.filterChipTextActive]}>
                    {option}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.filterBtnRow}>
              <TouchableOpacity
                style={styles.filterResetBtn}
                onPress={() => { setSelectedRadius('5 km'); setSelectedPrice('₹0 - ₹199'); }}>
                <Text style={styles.filterResetText}>Reset</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.filterApplyBtn}
                onPress={() => setShowFilter(false)}>
                <Text style={styles.filterApplyText}>Apply</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
    // tintColor: Colors.textSecondary,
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
  exploreServicesSection: {
    marginBottom: hp(2),
  },
  exploreServicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: wp(3),
    marginTop: hp(1),
  },
  exploreServiceCard: {
    width: '48%',
    backgroundColor: Colors.white,
    borderWidth: 1,
    // Border color changed to gray
    borderColor: '#D3D3D3',
    borderRadius: wp(3),
    padding: wp(3),
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.08,
    shadowRadius: 2,
  },
  exploreCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: wp(1),
  },
  exploreServiceIcon: {
    width: wp(10),
    height: wp(10),
  },
  exploreServiceInfo: {
    flex: 1,
    marginHorizontal: wp(1),
  },
  exploreServiceName: {
    fontSize: fp(11),
    fontFamily: Fonts.Bold,
    color: '#0EA5A4',
    lineHeight: fp(13),
  },
  exploreServicePrice: {
    fontSize: fp(12),
    fontFamily: Fonts.Bold,
    color: '#0EA5A4',
    marginTop: hp(0.2),
  },
  exploreArrowIcon: {
    width: wp(3.5),
    height: wp(3.5),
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
  exploreMoreList: {
    gap: wp(3),
    paddingRight: wp(2),
  },
  exploreMoreCard: {
    width: wp(45),
    backgroundColor: Colors.white,
    borderWidth: 1,
    // Border color changed to gray
    borderColor: '#D3D3D3',
    borderRadius: wp(3),
    padding: wp(3),
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.08,
    shadowRadius: 2,
  },
  exploreMoreImage: {
    width: wp(10),
    height: wp(10),
  },
  exploreMoreCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: wp(1),
  },
  exploreMoreInfo: {
    alignItems: 'flex-start',
    flex: 1,
    marginHorizontal: wp(1),
  },
  exploreMoreName: {
    fontSize: fp(11),
    fontFamily: Fonts.Bold,
    color: '#0EA5A4',
    lineHeight: fp(13),
  },
  exploreMorePrice: {
    fontSize: fp(12),
    fontFamily: Fonts.Bold,
    color: '#0EA5A4',
    marginTop: hp(0.2),
  },
  exploreMoreArrowIcon: {
    width: wp(3.5),
    height: wp(3.5),
  },
  filterOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  filterContent: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: wp(5),
    borderTopRightRadius: wp(5),
    paddingHorizontal: wp(5),
    paddingTop: hp(2),
    paddingBottom: hp(3),
  },
  filterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp(2),
    paddingBottom: hp(1.5),
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  filterTitle: {
    fontSize: fp(18),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
  filterCloseIcon: {
    width: wp(5),
    height: wp(5),
    tintColor: Colors.textSecondary,
  },
  filterSectionTitle: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
    marginBottom: hp(1.5),
    marginTop: hp(1),
  },
  filterOptionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: wp(2),
    marginBottom: hp(2),
  },
  filterChip: {
    paddingHorizontal: wp(4),
    paddingVertical: hp(1),
    borderRadius: wp(5),
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: Colors.white,
  },
  filterChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  filterChipText: {
    fontSize: fp(12),
    fontFamily: Fonts.Medium,
    color: Colors.textSecondary,
  },
  filterChipTextActive: {
    color: Colors.white,
  },
  filterBtnRow: {
    flexDirection: 'row',
    gap: wp(3),
    marginTop: hp(2),
  },
  filterResetBtn: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    borderRadius: wp(3),
    paddingVertical: hp(1.5),
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterResetText: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    color: Colors.textDark,
  },
  filterApplyBtn: {
    flex: 1,
    backgroundColor: Colors.primary,
    borderRadius: wp(3),
    paddingVertical: hp(1.5),
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterApplyText: {
    fontSize: fp(14),
    fontFamily: Fonts.Bold,
    color: Colors.white,
  },
});

export default ExploreServicesScreen;
