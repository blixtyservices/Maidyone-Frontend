import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Image,
  Platform,
  ScrollView,
  TextInput,
} from 'react-native';
import {Colors} from '../../constants/colors';
import {wp, hp, fp} from '../../constants/responsive';
import Images from '../../assets/images';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../../navigation/AppNavigator';
import {Fonts} from '../../constants/fonts';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Faq'>;
};

const tabs = ['All', 'Account', 'Bookings', 'Payments', '••• others'];

const faqData = [
  {
    icon: Images.profile,
    question: 'How do i create an account?',
    answer:
      'You can create an account by signing up with your email address or phone number. follow the steps on sign-up screen to get started.',
    category: 'Account',
  },
  {
    icon: Images.order,
    question: 'How do i book Services?',
    answer:
      'Browse available services on the home screen, select the service you need, choose your preferred date and time, and confirm your booking.',
    category: 'Bookings',
  },
  {
    icon: Images.calender,
    question: 'Can i reschedule or cancel my booking?',
    answer:
      'Yes, you can reschedule or cancel your booking from the My Bookings section. Please note that cancellation charges may apply depending on the timing.',
    category: 'Bookings',
  },
  {
    icon: Images.wallet,
    question: 'What payment method are accepted?',
    answer:
      'We accept credit/debit cards, UPI, net banking, and wallet payments. You can manage your payment methods in the Payment Methods section.',
    category: 'Payments',
  },
  {
    icon: Images.refund,
    question: 'How do refunds work?',
    answer:
      'Refunds are processed within 5-7 business days. If you cancel before the service provider is assigned, you get a full refund.',
    category: 'Payments',
  },
  {
    icon: Images.star,
    question: 'Why Feedback is importent?',
    answer:
      'Your feedback helps us improve our services and helps other users make informed decisions. It also helps service providers maintain quality.',
    category: 'Account',
  },
];

const FaqScreen = ({navigation}: Props) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);
  const [activeTab, setActiveTab] = useState('All');
  const [searchText, setSearchText] = useState('');

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const filteredFaqs = faqData.filter(item => {
    const matchesTab = activeTab === 'All' || item.category === activeTab;
    const matchesSearch =
      searchText === '' ||
      item.question.toLowerCase().includes(searchText.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={Colors.white} barStyle="dark-content" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image source={Images.back} style={styles.backIcon} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>FAQ's</Text>
        <TouchableOpacity onPress={() => navigation.navigate('HelpCenter')}>
          <Image source={Images.help1} style={styles.helpIcon} resizeMode="contain" />
        </TouchableOpacity>
      </View>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.heroSection}>
          <View style={styles.heroTextContainer}>
            <Text style={styles.heroTitle}>Frequently asked</Text>
            <Text style={styles.heroTitleHighlight}>Question</Text>
            <Text style={styles.heroSubtitle}>Find quick answer to common{'\n'}questions.</Text>
          </View>
          <Image source={Images.faqmsg} style={styles.heroImage} resizeMode="contain" />
        </View>
        <View style={styles.searchBar}>
          <Image source={Images.search} style={styles.searchIcon} resizeMode="contain" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search for a question..."
            placeholderTextColor={Colors.textSecondary}
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>
        <View style={styles.tabsContainer}>
          {tabs.map(tab => (
            <TouchableOpacity
              key={tab}
              style={[styles.tabItem, activeTab === tab && styles.tabItemActive]}
              onPress={() => setActiveTab(tab)}>
              <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <Text style={styles.sectionTitle}>Top Questions</Text>
        {filteredFaqs.map((item, index) => (
          <TouchableOpacity key={index} style={styles.faqItem} onPress={() => toggleExpand(index)} activeOpacity={0.7}>
            <View style={styles.faqHeader}>
              <View style={styles.faqIconCircle}>
                <Image source={item.icon} style={styles.faqIcon} resizeMode="contain" />
              </View>
              <Text style={styles.faqQuestion}>{item.question}</Text>
              <Image
                source={Images.dropdown}
                style={[styles.expandIcon, expandedIndex === index && styles.expandIconRotated]}
                resizeMode="contain"
              />
            </View>
            {expandedIndex === index && <Text style={styles.faqAnswer}>{item.answer}</Text>}
          </TouchableOpacity>
        ))}
        <View style={styles.helpBar}>
          <View style={styles.helpBarLeft}>
            <View style={styles.helpBarIconCircle}>
              <Image source={Images.msg} style={styles.helpBarIcon} resizeMode="contain" />
            </View>
            <View>
              <Text style={styles.helpBarTitle}>Still need help?</Text>
              <Text style={styles.helpBarSubtitle}>Our support team is here for you.</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.contactBtn} onPress={() => navigation.navigate('HelpCenter')}>
            <Text style={styles.contactBtnText}>Contact support</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default FaqScreen;

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: Colors.screenBackground},
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + hp(1) : hp(6),
    paddingHorizontal: wp(4),
    paddingBottom: hp(1.5),
    backgroundColor: Colors.white,
  },
  backIcon: {width: wp(10), height: wp(10)},
  headerTitle: {fontSize: fp(18), fontFamily: Fonts.Bold, color: Colors.textDark},
  helpIcon: {width: wp(7), height: wp(7), tintColor: Colors.primary},
  scrollContent: {paddingHorizontal: wp(5), paddingTop: hp(0.5), paddingBottom: hp(4)},
  heroSection: {flexDirection: 'row', alignItems: 'center', marginBottom: hp(1.5)},
  heroTextContainer: {flex: 1},
  heroTitle: {fontSize: fp(20), fontFamily: Fonts.Bold, color: Colors.textDark},
  heroTitleHighlight: {fontSize: fp(20), fontFamily: Fonts.Bold, color: Colors.primary, marginBottom: hp(0.8)},
  heroSubtitle: {fontSize: fp(12), color: Colors.textSecondary, lineHeight: fp(18), marginTop: hp(0.5)},
  heroImage: {width: wp(40), height: wp(40)},
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: wp(3),
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: wp(4),
    paddingVertical: hp(1),
    marginBottom: hp(2),
  },
  searchIcon: {width: wp(4.5), height: wp(4.5), marginRight: wp(3), tintColor: Colors.textSecondary},
  searchInput: {flex: 1, fontSize: fp(13), color: Colors.textDark, padding: 0},
  tabsContainer: {flexDirection: 'row', marginBottom: hp(2.5), flexWrap: 'nowrap', justifyContent: 'space-between'},
  tabItem: {
    paddingHorizontal: wp(3),
    paddingVertical: hp(1),
    borderRadius: wp(5),
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  tabItemActive: {backgroundColor: Colors.primary, borderColor: Colors.primary},
  tabText: {fontSize: fp(12), fontFamily: Fonts.Medium, color: Colors.textSecondary},
  tabTextActive: {color: Colors.white},
  sectionTitle: {fontSize: fp(16), fontFamily: Fonts.Bold, color: Colors.textDark, marginBottom: hp(1.5)},
  faqItem: {
    backgroundColor: Colors.white,
    borderRadius: wp(3),
    padding: wp(4),
    marginBottom: hp(1.2),
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.03,
    shadowRadius: 3,
    elevation: 1,
  },
  faqHeader: {flexDirection: 'row', alignItems: 'center'},
  faqIconCircle: {
    width: wp(9),
    height: wp(9),
    borderRadius: wp(4.5),
    backgroundColor: '#F2FAFB',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp(3),
  },
  faqIcon: {width: wp(4.5), height: wp(4.5), tintColor: Colors.primary},
  faqQuestion: {flex: 1, fontSize: fp(13), fontFamily: Fonts.Bold, color: Colors.primary},
  expandIcon: {width: wp(3.5), height: wp(3.5), tintColor: Colors.primary},
  expandIconRotated: {transform: [{rotate: '180deg'}]},
  faqAnswer: {fontSize: fp(12), color: Colors.textSecondary, marginTop: hp(1.5), marginLeft: wp(12), lineHeight: fp(18)},
  helpBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: wp(4),
    padding: wp(4),
    marginTop: hp(2),
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  helpBarLeft: {flex: 1, flexDirection: 'row', alignItems: 'center'},
  helpBarIconCircle: {
    width: wp(10),
    height: wp(10),
    borderRadius: wp(5),
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp(3),
  },
  helpBarIcon: {width: wp(5), height: wp(5), tintColor: Colors.primary},
  helpBarTitle: {fontSize: fp(13), fontFamily: Fonts.Bold, color: Colors.primary},
  helpBarSubtitle: {fontSize: fp(10), color: Colors.textSecondary, marginTop: hp(0.2)},
  contactBtn: {backgroundColor: Colors.primary, paddingHorizontal: wp(2.5), paddingVertical: hp(1), borderRadius: wp(2)},
  contactBtnText: {fontSize: fp(11), fontFamily: Fonts.Bold, color: Colors.white},
});
