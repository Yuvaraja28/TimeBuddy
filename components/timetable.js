import { View, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export function TimeTableBlock({ data, subjects, backgroundColor = ['#212b47', '#1c243b'], opacity = 1 }) {
  return (
    <LinearGradient
      colors={backgroundColor}
      style={{...AppStyles.timeTableBox, opacity: opacity }}
    >
      {(Array.isArray(data.data) ? data.data : [data.data]).map((timetableData, index) =>
        <View key={index}>
          {(index % 2 != 0) &&
            <Text style={AppStyles.timeTableBoxMultipleSplit}>
              (OR)
            </Text>
          }
          <View>
            <Text style={AppStyles.timetableTitle}>
              {subjects[timetableData]?.title}
            </Text>
            <View style={AppStyles.timeTableInnerDivide}>
              <View style={AppStyles.timeTableSplit}>
                <Text style={AppStyles.timeTableSplitContent}>
                  {subjects[timetableData]?.staff}
                </Text>
                <Text style={{ opacity: 0.7, ...AppStyles.timeTableSplitContent }}>
                  {subjects[timetableData]?.subject_code}
                </Text>
              </View>
              <View style={AppStyles.timeTableSplit}>
                <Text style={AppStyles.timeTableSplitContent}>
                  {data.start.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })} - {data.end.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })}
                </Text>
                <Text style={AppStyles.timeTableSplitContent}>
                  {timetableData}
                </Text>
              </View>
            </View>
          </View>
        </View>
      )}
    </LinearGradient>
  )
}

export function SubjectsBlock({ subject_title, subjects, backgroundColor = ['#212b47', '#1c243b'], opacity = 1 }) {
  return (
    <LinearGradient
      colors={backgroundColor}
      style={{...AppStyles.timeTableBox, opacity: opacity }}
    >
      <View>
        <View style={AppStyles.timeTableSplit}>
          <Text style={AppStyles.timetableTitle}>
            {subjects[subject_title]?.title}
          </Text>
          <Text style={{ opacity: 0.7, ...AppStyles.timeTableSplitContent }}>
            {subject_title}
          </Text>
        </View>
        <View style={AppStyles.timeTableInnerDivide}>
          <View style={AppStyles.timeTableSplit}>
            <Text style={{ opacity: 0.8, ...AppStyles.timeTableSplitContent}}>
              {subjects[subject_title]?.staff}
            </Text>
            <Text style={{ opacity: 0.7, ...AppStyles.timeTableSplitContent }}>
              {subjects[subject_title]?.subject_code}
            </Text>
          </View>
        </View>
      </View>
    </LinearGradient>
  )
}