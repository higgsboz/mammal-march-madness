import { Card, H5, Paragraph, YStack, XStack, Separator } from 'tamagui'
import { Animal, Matchup } from '../lib/tournament-data'

interface MatchupCardProps {
  matchup: Matchup
  animal1: Animal
  animal2: Animal
  selectedWinnerId?: string
  onSelectWinner?: (animalId: string) => void
  disabled?: boolean
}

export function MatchupCard({
  matchup,
  animal1,
  animal2,
  selectedWinnerId,
  onSelectWinner,
  disabled,
}: MatchupCardProps) {
  const isAnimal1Selected = selectedWinnerId === animal1.id
  const isAnimal2Selected = selectedWinnerId === animal2.id

  return (
    <Card
      elevate
      bordered
      bg="$surface0"
      borderColor="$surface1"
      padding="$3"
      gap="$2"
    >
      <H5 color="$mauve" fontSize="$4" textAlign="center">
        Round {matchup.round}
      </H5>
      
      <Separator borderColor="$surface1" />

      {/* Animal 1 */}
      <Card
        bg={isAnimal1Selected ? '$green' : '$surface1'}
        borderColor={isAnimal1Selected ? '$teal' : '$surface2'}
        bordered
        pressStyle={{ scale: disabled ? 1 : 0.98 }}
        onPress={disabled ? undefined : () => onSelectWinner?.(animal1.id)}
        cursor={disabled ? 'default' : 'pointer'}
        padding="$2"
        animation="quick"
      >
        <XStack justify="space-between" items="center">
          <YStack flex={1}>
            <Paragraph
              color={isAnimal1Selected ? '$crust' : '$text'}
              fontWeight="bold"
              fontSize="$4"
            >
              {animal1.name}
            </Paragraph>
            <Paragraph
              color={isAnimal1Selected ? '$mantle' : '$subtext1'}
              fontSize="$2"
            >
              {animal1.scientificName}
            </Paragraph>
          </YStack>
          <Paragraph
            color={isAnimal1Selected ? '$crust' : '$overlay1'}
            fontWeight="bold"
            fontSize="$5"
          >
            #{animal1.seed}
          </Paragraph>
        </XStack>
      </Card>

      <Paragraph color="$overlay1" textAlign="center" fontWeight="bold">
        VS
      </Paragraph>

      {/* Animal 2 */}
      <Card
        bg={isAnimal2Selected ? '$green' : '$surface1'}
        borderColor={isAnimal2Selected ? '$teal' : '$surface2'}
        bordered
        pressStyle={{ scale: disabled ? 1 : 0.98 }}
        onPress={disabled ? undefined : () => onSelectWinner?.(animal2.id)}
        cursor={disabled ? 'default' : 'pointer'}
        padding="$2"
        animation="quick"
      >
        <XStack justify="space-between" items="center">
          <YStack flex={1}>
            <Paragraph
              color={isAnimal2Selected ? '$crust' : '$text'}
              fontWeight="bold"
              fontSize="$4"
            >
              {animal2.name}
            </Paragraph>
            <Paragraph
              color={isAnimal2Selected ? '$mantle' : '$subtext1'}
              fontSize="$2"
            >
              {animal2.scientificName}
            </Paragraph>
          </YStack>
          <Paragraph
            color={isAnimal2Selected ? '$crust' : '$overlay1'}
            fontWeight="bold"
            fontSize="$5"
          >
            #{animal2.seed}
          </Paragraph>
        </XStack>
      </Card>
    </Card>
  )
}

