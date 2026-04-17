import { useState, useEffect } from 'react'
import { useLocalSearchParams, useRouter } from 'expo-router'
import {
  Button,
  H2,
  Paragraph,
  ScrollView,
  Spinner,
  YStack,
  Tabs,
} from 'tamagui'
import { Save } from '@tamagui/lucide-icons'
import { useAuth } from '../../contexts/AuthContext'
import { supabase } from '../../lib/supabase'
import { useToastController } from '@tamagui/toast'
import { RegionBracket } from '../../components/RegionBracket'
import {
  generateInitialMatchups,
  Matchup,
  Region,
} from '../../lib/tournament-data'

export default function BracketScreen() {
  const { groupId } = useLocalSearchParams()
  const [matchups, setMatchups] = useState<Matchup[]>([])
  const [predictions, setPredictions] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [selectedRegion, setSelectedRegion] = useState<Region>('Tundra')
  const { user } = useAuth()
  const router = useRouter()
  const toast = useToastController()

  useEffect(() => {
    loadBracket()
  }, [groupId])

  const loadBracket = async () => {
    try {
      setLoading(true)

      // Generate initial matchups
      const initialMatchups = generateInitialMatchups()
      setMatchups(initialMatchups)

      // Load existing predictions if any
      const { data, error } = await supabase
        .from('brackets')
        .select('predictions')
        .eq('user_id', user?.id)
        .eq('group_id', groupId)
        .single()

      if (error && error.code !== 'PGRST116') {
        // PGRST116 is "not found" error, which is okay
        throw error
      }

      if (data?.predictions) {
        setPredictions(data.predictions as Record<string, string>)
      }
    } catch (error: any) {
      toast.show('Error', { message: error.message })
    } finally {
      setLoading(false)
    }
  }

  const handleSelectWinner = (matchupId: string, winnerId: string) => {
    setPredictions((prev) => ({
      ...prev,
      [matchupId]: winnerId,
    }))
  }

  const saveBracket = async () => {
    try {
      setSaving(true)

      // Check if bracket already exists
      const { data: existing } = await supabase
        .from('brackets')
        .select('id')
        .eq('user_id', user?.id)
        .eq('group_id', groupId)
        .single()

      if (existing) {
        // Update existing bracket
        const { error } = await supabase
          .from('brackets')
          .update({
            predictions,
            updated_at: new Date().toISOString(),
          })
          .eq('id', existing.id)

        if (error) throw error
      } else {
        // Create new bracket
        const { error } = await supabase.from('brackets').insert({
          user_id: user?.id,
          group_id: groupId,
          predictions,
        })

        if (error) throw error
      }

      toast.show('Success', {
        message: 'Bracket saved successfully!',
      })
    } catch (error: any) {
      toast.show('Error', {
        message: error.message || 'Failed to save bracket',
      })
    } finally {
      setSaving(false)
    }
  }

  const regions: Region[] = ['Tundra', 'Savanna', 'Rainforest', 'Ocean']

  const getCompletionPercentage = () => {
    const totalMatchups = matchups.length
    const completedMatchups = Object.keys(predictions).length
    return totalMatchups > 0
      ? Math.round((completedMatchups / totalMatchups) * 100)
      : 0
  }

  if (loading) {
    return (
      <YStack flex={1} items="center" justify="center" bg="$background">
        <Spinner size="large" color="$blue" />
      </YStack>
    )
  }

  return (
    <YStack flex={1} bg="$background">
      <YStack padding="$4" gap="$3" bg="$background" borderBottomWidth={1} borderBottomColor="$surface1">
        <H2 color="$mauve">Make Your Predictions</H2>
        <Paragraph color="$subtext1">
          {getCompletionPercentage()}% Complete ({Object.keys(predictions).length}/
          {matchups.length} matchups)
        </Paragraph>
        <Button
          bg="$green"
          color="$crust"
          icon={Save}
          onPress={saveBracket}
          disabled={saving}
        >
          {saving ? <Spinner color="$crust" /> : 'Save Bracket'}
        </Button>
      </YStack>

      <Tabs
        defaultValue="Tundra"
        orientation="horizontal"
        flexDirection="column"
        flex={1}
      >
        <Tabs.List
          separator={<></>}
          backgroundColor="$surface0"
          padding="$2"
          borderBottomWidth={1}
          borderBottomColor="$surface1"
        >
          {regions.map((region) => (
            <Tabs.Tab
              key={region}
              value={region}
              flex={1}
              bg={selectedRegion === region ? '$blue' : 'transparent'}
              onPress={() => setSelectedRegion(region)}
            >
              <Paragraph
                color={selectedRegion === region ? '$crust' : '$text'}
                fontSize="$3"
                fontWeight="bold"
              >
                {region}
              </Paragraph>
            </Tabs.Tab>
          ))}
        </Tabs.List>

        {regions.map((region) => (
          <Tabs.Content key={region} value={region} flex={1}>
            <RegionBracket
              region={region}
              matchups={matchups}
              predictions={predictions}
              onSelectWinner={handleSelectWinner}
            />
          </Tabs.Content>
        ))}
      </Tabs>
    </YStack>
  )
}

