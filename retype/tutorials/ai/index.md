---
label: "AI & Machine Learning"
icon: brain
---
# AI & Machine Learning

Explore the foundations of artificial intelligence, machine learning, and practical AI workflows.

## Topics

- Artificial Intelligence
- Machine Learning
- Deep Learning
- Generative AI
- Python for AI
- TensorFlow
- PyTorch
- NLP
- Computer Vision

## Learning flow

Learn → Examples → Exercises → Quiz → Projects → Interview Questions → References

## Example

```python
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier

X, y = load_iris(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)
model = RandomForestClassifier()
model.fit(X_train, y_train)
print(model.score(X_test, y_test))
```
