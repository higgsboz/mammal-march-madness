import { H3, YStack, ScrollView } from 'tamagui'
import { MatchupCard } from './MatchupCard'
import { Matchup, getAnimalById, Region } from '../lib/tournament-data'

interface RegionBracketProps {
  region: Region
  matchups: Matchup[]
  predictions: Record<string, string>
  onSelectWinner?: (matchupId: string, winnerId: string) => void
  disabled?: boolean
}

export function RegionBracket({
  region,
  matchups,
  predictions,
  onSelectWinner,
  disabled,
}: RegionBracketProps) {
  const regionMatchups = matchups.filter(m => m.region === region)

  return (
    <YStack flex={1} gap="$3" padding="$3">
      <H3 color="$mauve" textAlign="center">
        {region} Region
      </H3>
      
      <ScrollView showsVerticalScrollIndicator={false}>
        <YStack gap="$3" paddingBottom="$4">
          {regionMatchups.map(matchup => {
            const animal1 = getAnimalById(matchup.animal1Id)
            const animal2 = getAnimalById(matchup.animal2Id)

            if (!animal1 || !animal2) return null

            return (
              <MatchupCard
                key={matchup.id}
                matchup={matchup}
                animal1={animal1}
                animal2={animal2}
                selectedWinnerId={predictions[matchup.id]}
                onSelectWinner={(winnerId) => onSelectWinner?.(matchup.id, winnerId)}
                disabled={disabled}
              />
            )
          })}
        </YStack>
      </ScrollView>
    </YStack>
  )
}

