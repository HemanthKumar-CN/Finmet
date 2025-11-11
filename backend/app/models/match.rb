class Match < ApplicationRecord
  belongs_to :winner, class_name: 'Player', foreign_key: 'winner_id'
  belongs_to :loser, class_name: 'Player', foreign_key: 'loser_id'
  
  validates :winner_id, presence: true
  validates :loser_id, presence: true
  validate :different_players
  
  before_create :set_played_at
  after_create :update_player_stats
  
  private
  
  def different_players
    if winner_id == loser_id
      errors.add(:base, "Winner and loser must be different players")
    end
  end
  
  def set_played_at
    self.played_at ||= Time.current
  end
  
  def update_player_stats
    winner.increment!(:wins)
    loser.increment!(:losses)
  end
end
