import { useState, useEffect } from 'react'
import {
  Card,
  H2,
  H4,
  Paragraph,
  ScrollView,
  Spinner,
  YStack,
  XStack,
  Tabs,
} from 'tamagui'
import { Trophy } from '@tamagui/lucide-icons'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../contexts/AuthContext'
import { animals, Region } from '../../lib/tournament-data'

interface TournamentResult {
  round: number
  matchup_id: string
  winner_id: string
}

export default function ResultsScreen() {
  const [results, setResults] = useState<TournamentResult[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedRegion, setSelectedRegion] = useState<Region>('Tundra')
  const { user } = useAuth()

  useEffect(() => {
    fetchResults()
  }, [])

  const fetchResults = async () => {
    try {
      const { data, error } = await supabase
        .from('tournament_results')
        .select('*')
        .order('round', { ascending: true })

      if (error) throw error
      setResults(data || [])
    } catch (error) {
      console.error('Error fetching results:', error)
    } finally {
      setLoading(false)
    }
  }

  const regions: Region[] = ['Tundra', 'Savanna', 'Rainforest', 'Ocean']

  if (loading) {
    return (
      <YStack flex={1} items="center" justify="center" bg="$background">
        <Spinner size="large" color="$blue" />
      </YStack>
    )
  }

  return (
    <YStack flex={1} bg="$background" padding="$4" gap="$4">
      <H2 color="$mauve">Tournament Results</H2>

      {results.length === 0 ? (
        <Card bg="$surface0" padding="$4">
          <YStack items="center" gap="$3">
            <Trophy size={48} color="$overlay1" />
            <Paragraph color="$subtext1" textAlign="center" fontSize="$5">
              No results yet
            </Paragraph>
            <Paragraph color="$subtext0" textAlign="center">
              Tournament results will appear here as matches are completed.
            </Paragraph>
          </YStack>
        </Card>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          <YStack gap="$3" paddingBottom="$4">
            <Tabs
              defaultValue="Tundra"
              orientation="horizontal"
              flexDirection="column"
              gap="$3"
            >
              <Tabs.List
                separator={<></>}
                backgroundColor="$surface0"
                borderRadius="$4"
                padding="$1"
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
                    >
                      {region}
                    </Paragraph>
                  </Tabs.Tab>
                ))}
              </Tabs.List>

              {regions.map((region) => (
                <Tabs.Content key={region} value={region}>
                  <YStack gap="$2">
                    {results
                      .filter((r) => r.matchup_id.startsWith(region.toLowerCase()))
                      .map((result) => {
                        const winner = animals.find((a) => a.id === result.winner_id)
                        return (
                          <Card key={result.matchup_id} bg="$surface0" padding="$3">
                            <XStack justify="space-between" items="center">
                              <YStack flex={1}>
                                <Paragraph color="$overlay1" fontSize="$2">
                                  Round {result.round}
                                </Paragraph>
                                <Paragraph color="$text" fontWeight="bold" fontSize="$4">
                                  {winner?.name || 'Unknown'}
                                </Paragraph>
                                <Paragraph color="$subtext1" fontSize="$2">
                                  {winner?.scientificName}
                                </Paragraph>
                              </YStack>
                              <Trophy size={24} color="$yellow" />
                            </XStack>
                          </Card>
                        )
                      })}
                    {results.filter((r) => r.matchup_id.startsWith(region.toLowerCase()))
                      .length === 0 && (
                      <Card bg="$surface0" padding="$3">
                        <Paragraph color="$subtext1" textAlign="center">
                          No results for this region yet
                        </Paragraph>
                      </Card>
                    )}
                  </YStack>
                </Tabs.Content>
              ))}
            </Tabs>
          </YStack>
        </ScrollView>
      )}
    </YStack>
  )
}

