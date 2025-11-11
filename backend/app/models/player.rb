class Player < ApplicationRecord
  validates :name, presence: true, uniqueness: true
  
  has_many :won_matches, class_name: 'Match', foreign_key: 'winner_id', dependent: :destroy
  has_many :lost_matches, class_name: 'Match', foreign_key: 'loser_id', dependent: :destroy
  
  after_initialize :set_defaults
  
  def set_defaults
    self.wins ||= 0
    self.losses ||= 0
  end
  
  def win_rate
    total_matches = wins + losses
    return 0 if total_matches == 0
    ((wins.to_f / total_matches) * 100).round(1)
  end
end
