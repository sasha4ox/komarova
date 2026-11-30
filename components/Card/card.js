"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import styles from "./card.module.css";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import CheckIcon from "@mui/icons-material/Check";

export default function Card({ name, price, photo, checkName, items }) {
  const t = useTranslations("card");

  return (
    <div className={styles.offerCard}>
      <div className={styles.offerHeader}>
        <span>{name}</span>
        <span>{price}</span>
      </div>
      <div className={styles.offersPhoto}>
        <Image
          className={styles.photo}
          src={`/${photo}`}
          quality={100}
          fill
          alt={t("photoAlt", { name })}
        />
      </div>
      <div className={styles.offerDetails}>
        <p className={styles.offerCheckHeader}>{checkName}</p>
        <List className={styles.offerList} disablePadding>
          {items &&
            items.map((item) => (
              <ListItem disablePadding key={item}>
                <ListItemButton className={styles.offerItem}>
                  <ListItemIcon classes={{ root: styles.offerChecks }}>
                    <CheckIcon sx={{ color: "white" }} />
                  </ListItemIcon>
                  <ListItemText
                    primary={item}
                    slotProps={{
                      primary: { className: styles.offerItemText },
                    }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
        </List>
      </div>
    </div>
  );
}
