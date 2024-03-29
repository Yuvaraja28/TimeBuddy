import { StyleSheet } from "react-native"

export default AppStyles = StyleSheet.create({
  backgroundBodyColor: {
    height: '100%',
    backgroundColor: '#080b16',
  },
  mainBody: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    marginTop: 8,
    marginBottom: 5
  },
  noClassesContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    paddingVertical: 25,
  },
  noClasses: {
    color: '#fff',
    fontSize: 16.5,
    opacity: 0.8,
    margin: 20,
    textAlign: 'center',
    fontFamily: 'Poppins_500Medium' 
  },
  homeContentTitle: {
    color: '#fff',
    fontSize: 22,
    opacity: 0.9,
    marginVertical: 2,
    marginHorizontal: 14,
    fontFamily: 'Poppins_600SemiBold' 
  },
  timeTableBox: {
    display: 'flex',
    justifyContent: 'space-between',
    backgroundColor: '#11182f',
    borderWidth: 0.5,
    borderColor: 'rgba(30,41,59,.5)',
    borderRadius: 12,
    padding: 10,
    paddingHorizontal: 15,
    marginHorizontal: 5,
    marginBottom: 5,
    elevation: 2,
    shadowColor: 'rgba(27, 31, 35, 0.15)'
  },
  timeTableBoxMultipleSplit: {
    color: '#fff',
    opacity: 0.6,
    fontSize: 12,
    textAlign: 'center',
    fontFamily: 'Poppins_600SemiBold'
  },
  timetableTitle: {
    color: '#fff',
    fontSize: 17,
    marginBottom: -2,
    fontFamily: 'Poppins_600SemiBold',
  },
  timeTableSplit: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    opacity: 0.8
  },
  timeTableSplitContent: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'Poppins_500Medium'
  },
  BottomBar: {
    tabBarActiveTintColor: '#95b4f0',
    tabBarStyle: {
      backgroundColor: '#11182f',
      height: 56
    },
    tabBarIconStyle: {
      marginTop: 4
    },
    tabBarLabelStyle: {
      fontSize: 15,
      paddingBottom: 6
    },
  },
  HeaderTitleForBottomBar: {
    headerTintColor: '#fff',
    headerStyle: {
      backgroundColor: '#11182f',
    },
    headerTitleStyle: {
      fontFamily: 'Poppins_500Medium',
    }
  },
  DateTabBar: {
    tabBarLabelStyle: {
      color: '#fff'
    },
    tabBarStyle: {
      backgroundColor: '#11182f',
      fontFamily: 'Poppins_500Medium',
    },
  },
  LandingContainer: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    height: '80%',
    paddingHorizontal: 20,
  },
  LandingTitle: {
    fontSize: 28,
    color: '#fff',
    marginBottom: 6,
    marginLeft: 4,
    fontFamily: 'Poppins_600SemiBold'
  },
  LandingTextInput: {
    color: '#fff',
    fontSize: 16,
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 10,
    backgroundColor: '#11203a',
    borderColor: '#1d3259',
    borderWidth: 2,
    marginBottom: 8
  },
  LandingErrorText: {
    color: '#A3393D',
    marginTop: 12,
    textAlign: 'center'
  },
  LandingButton: {
    backgroundColor: '#1d3259',
    marginTop: 12,
    padding: 6,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: 'center',
    borderColor: '#11203a',
    borderWidth: 2
  },
  LandingButtonText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
  },
  LandingSelect: {
    itemText: {
      color: '#fff',
      marginLeft: 6,
      fontSize: 16,
    },
    subItemText: {
      color: '#fff',
      marginLeft: 12,
      fontSize: 15,
      opacity: 0.6
    },
    selectToggle: {
      paddingVertical: 8,
      paddingHorizontal: 15,
      borderRadius: 10,
      backgroundColor: '#11203a',
      borderColor: '#1d3259',
      borderWidth: 2
    },
    selectToggleText: {
      color: '#aaa'
    },
    toggleIcon: {
      backgroundColor: '#11203a',
    },
    selectedItem: {
      backgroundColor: '#080b16',
      paddingRight: 8
    },
    separator: {
      marginTop: 2,
      backgroundColor: '#1d3259'
    },
    searchBar: {
      backgroundColor: '#1d3259',
    },
    item: {
      backgroundColor: '#11203a'
    },
    subItem: {
      backgroundColor: '#11203a'
    },
    container: {
      backgroundColor: '#11203a',
    }
  },
  ProfileContainer: {
    paddingHorizontal: 5,
    paddingTop: 12,
  },
  ProfileDataBox: {
    display: 'flex',
    justifyContent: 'space-between',
    backgroundColor: '#11182f',
    borderWidth: 1,
    borderColor: '#11203a',
    borderRadius: 18,
    padding: 6,
    paddingHorizontal: 15,
    marginHorizontal: 5,
    marginBottom: 8,
    elevation: 2,
    shadowColor: 'rgba(27, 31, 35, 0.15)'
  },
  ProfileDataTitle: {
    color: '#fff',
    fontSize: 22,
    opacity: 0.8,
    marginBottom: -5,
    fontFamily: 'Poppins_600SemiBold',
  },
  ProfileDataSplit: {
    display: 'flex',
    flexDirection: 'column',
    gap: -2
  },
  ProfileDataValueBold: {
    color: '#fff',
    fontSize: 17,
    opacity: 0.8,
    fontFamily: 'Poppins_500Medium'
  },
  ProfileDataValue: {
    color: '#fff',
    opacity: 0.6,
    fontSize: 16,
    marginTop: -4,
    fontFamily: 'Poppins_400Regular'
  },
  ProfileSettingsSplit: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: -8,
    gap: 2
  },
  ProfileLogoutButton: {
    backgroundColor: '#1d3259',
    borderRadius: 18,
    alignItems: "center",
    justifyContent: 'center',
    borderColor: '#11203a',
    borderWidth: 2,
    padding: 6,
    paddingHorizontal: 15,
    marginHorizontal: 5,
    marginBottom: 8
  },
  ProfileDevelopersList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6
  },
  ProfileDeveloperContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    backgroundColor: '#212b47',
    borderRadius: 15,
    padding: 8,
  },
  ProfileDeveloperContentContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    gap: -8
  },
  ProfileDeveloperName: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'Poppins_600SemiBold',
  },
  ProfileDeveloperContent: {
    color: '#fff',
    fontSize: 14,
    marginBottom: 2,
    fontFamily: 'Poppins_400Regular' 
  },
  ProfileDeveloperLink: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#95b4f0',
    fontSize: 12,
    marginTop: 6,
    textAlign: 'center',
    paddingTop: 4,
    paddingHorizontal: 8,
    borderWidth: 1,
    borderRadius: 15,
    borderColor: '#95b4f0',
    backgroundColor: '#1d3259',
    fontFamily: 'Poppins_500Medium' 
  }
})
