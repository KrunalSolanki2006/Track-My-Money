import Goal from "../Models/Goal.js";


export const addGoal = async (req, res) => {
  try {
    const { goalName,description,targetAmount} = req.body;

    const goal = await Goal.create({
      userId: req.session.userId,
      goalName,
      description,
      targetAmount
    });

    res.status(201).json(goal);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateGoal = async (req, res) => {
  try {
    const { goalName, description, targetAmount } = req.body;

    const goal = await Goal.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.session.userId
      },
      {
        goalName,
        description,
        targetAmount
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!goal) {
      return res.status(404).json({
        message: "Goal not found"
      });
    }

    res.json(goal);
  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};

export const deleteGoal = async (req, res) => {
  try {
    const goal = await Goal.findOneAndDelete({
      _id: req.params.id,
      userId: req.session.userId,
    });

    if (!goal) {
      return res.status(404).json({
        message: "Goal not found",
      });
    }

    res.status(200).json({
      message: "Goal deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

export const getAllGoalData = async (req, res) => {
  
  try {
    const goals = await Goal.find({
      userId: req.session.userId,
    });

    res.status(200).json(goals);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }

};