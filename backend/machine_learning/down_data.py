import kagglehub
import os
import matplotlib.pyplot as plt
import matplotlib.image as mpimg
import pandas as pd
import tensorflow as tf
from keras.preprocessing.image import load_img, img_to_array
import numpy as np
from keras import layers, models
from keras.models import load_model


# Download latest version of the dataset
path = kagglehub.dataset_download("pooriamst/website-screenshots")

#print("Path to dataset files:", path)
#sample_file = None
##for root, dirs, files in os.walk(path):
 #   for file in files:
  #      if file.endswith(".jpg") or file.endswith(".png"):  # make sure it's an image
   #         sample_file = os.path.join(root, file)
    #        break
    #if sample_file:
     #   break
#print("Sample image file:", sample_file)


#img = mpimg.imread(sample_file)
#plt.imshow(img)
#plt.axis("off")   # hides the pixel grid
#plt.show()

#print("Class names:", class_names)

#for root, dirs, files in os.walk(path):
   # print(root)


#path = "/Users/Sandras/.cache/kagglehub/datasets/pooriamst/website-screenshots/versions/1/train"
#print(os.listdir(path)[:10])  # show first 10 items in train folder

base_path="/Users/Sandras/.cache/kagglehub/datasets/pooriamst/website-screenshots/versions/1"

classes=['button','field', 'heading', 'link', 'label', 'text', 'image', 'iframe']
class_names = sorted(os.listdir(path))


#letting the filename to be equal to the label
def classesAnnotation(data_dir, img_size=(160, 160)):
    csv_file = os.path.join(data_dir, '_classes.csv')
    df=pd.read_csv(csv_file)
    print("Total samples:", len(df))   # if using pandas dataframe
    images = []
    labels=[]
    for _, row in df.iterrows():
        img_path = os.path.join(data_dir, row["filename"])
        if not os.path.exists(img_path):
            continue 
        img = load_img(img_path, target_size=img_size)
        img_array = img_to_array(img) / 255.0  # normalize
        images.append(img_array) 
        label = row[1:].values.astype("float32")  # multi-label 
        labels.append(label)

    return np.array(images), np.array(labels)
    
train_dir = os.path.join(base_path, "train")
val_dir   = os.path.join(base_path, "valid")
test_dir  = os.path.join(base_path, "test")
 
X_train, y_train = classesAnnotation(train_dir)
X_val, y_val     = classesAnnotation(val_dir)
X_test, y_test   = classesAnnotation(test_dir)

print("Training data shape:", X_train.shape, y_train.shape)

num_classes = len(classes)
model = models.Sequential([
    layers.Input(shape=(160, 160, 3)),  # your resized image shape
    layers.Conv2D(32, (3, 3), activation='relu'),
    layers.MaxPooling2D((2, 2)),

    layers.Conv2D(64, (3, 3), activation='relu'),
    layers.MaxPooling2D((2, 2)),

    layers.Conv2D(128, (3, 3), activation='relu'),
    layers.MaxPooling2D((2, 2)),

    layers.Flatten(),
    layers.Dense(128, activation='relu'),
    layers.Dense(num_classes, activation='sigmoid')  # multi-label
])

model.compile(
    optimizer='adam',
    loss='binary_crossentropy',   # multi-label loss
    metrics=['accuracy']
)

model.summary()

training=model.fit(
      X_train, y_train,
      epochs=10,
      validation_data=(X_val, y_val),
      batch_size=32,
      shuffle=1000
    )
test_loss, test_acc = model.evaluate(X_test, y_test, verbose=2)
#print('\nTest accuracy:', test_acc)

# Save the trained model inside backend/ml/
model.save("machine_learning/download_data.h5")